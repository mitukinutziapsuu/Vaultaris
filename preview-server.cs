using System;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;
using System.Collections.Generic;
using System.IO.Compression;
using System.Text.RegularExpressions;

public sealed class VaultarisPreviewServer {
    private readonly string root;
    private readonly TcpListener listener;
    private volatile bool running;
    private readonly Dictionary<string, byte[]> compressed = new Dictionary<string, byte[]>();
    private readonly Dictionary<string,string> types = new Dictionary<string,string>(StringComparer.OrdinalIgnoreCase) {
        {".html","text/html; charset=utf-8"}, {".js","text/javascript; charset=utf-8"},
        {".json","application/json"}, {".png","image/png"}, {".jpg","image/jpeg"},
        {".webp","image/webp"}, {".ogg","audio/ogg"}, {".mp3","audio/mpeg"},
        {".wav","audio/wav"}, {".ttf","font/ttf"}, {".woff2","font/woff2"},
        {".wasm","application/wasm"}, {".svg","image/svg+xml"}, {".m4a","audio/mp4"}
    };
    public VaultarisPreviewServer(string directory, int port) {
        root = Path.GetFullPath(directory).TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;
        listener = new TcpListener(IPAddress.Loopback, port);
    }
    public void Start() {
        listener.Start();
        running = true;
        Thread thread = new Thread(Accept);
        thread.IsBackground = true;
        thread.Start();
    }
    public void Stop() { running = false; listener.Stop(); }
    private void Accept() {
        while (running) {
            try {
                TcpClient client = listener.AcceptTcpClient();
                ThreadPool.QueueUserWorkItem(delegate { Handle(client); });
            } catch (SocketException) { if (!running) break; }
              catch (ObjectDisposedException) { break; }
        }
    }
    private static void Header(Stream stream, string status, string extra, long length) {
        byte[] bytes = Encoding.ASCII.GetBytes("HTTP/1.1 " + status + "\r\nContent-Length: " + length +
            "\r\nConnection: close\r\n" + extra + "\r\n");
        stream.Write(bytes, 0, bytes.Length);
    }
    private void Handle(TcpClient client) {
        try {
            using (client) {
                client.ReceiveTimeout = 3000;
                client.SendTimeout = 30000;
                using (NetworkStream stream = client.GetStream()) {
                    // Browsers may preconnect or close a request during navigation.
                    StringBuilder request = new StringBuilder();
                    int matched = 0;
                    while (request.Length < 16384 && matched < 4) {
                        int b = stream.ReadByte();
                        if (b < 0) return;
                        request.Append((char)b);
                        char expected = matched == 0 || matched == 2 ? '\r' : '\n';
                        matched = b == expected ? matched + 1 : (b == '\r' ? 1 : 0);
                    }
                    if (matched != 4) return;
                    string[] lines = request.ToString().Split(new string[]{"\r\n"}, StringSplitOptions.None);
                    string[] first = lines[0].Split(' ');
                    if (first.Length < 2 || (first[0] != "GET" && first[0] != "HEAD")) {
                        Header(stream, "405 Method Not Allowed", "", 0); return;
                    }
                    string name;
                    try { name = Uri.UnescapeDataString(first[1].Split('?')[0]); }
                    catch (UriFormatException) { Header(stream, "400 Bad Request", "", 0); return; }
                    if (name == "/") name = "/index.html";
                    string relative = name.TrimStart('/').Replace('/', Path.DirectorySeparatorChar);
                    string file;
                    try { file = Path.GetFullPath(Path.Combine(root, relative)); }
                    catch (ArgumentException) { Header(stream, "400 Bad Request", "", 0); return; }
                    string type;
                    if (!file.StartsWith(root, StringComparison.OrdinalIgnoreCase) ||
                        Array.Exists(relative.Split(Path.DirectorySeparatorChar), delegate(string part) { return part.StartsWith("."); }) ||
                        !types.TryGetValue(Path.GetExtension(file), out type) || !File.Exists(file)) {
                        Header(stream, "404 Not Found", "", 0); return;
                    }
                    using (FileStream input = File.OpenRead(file)) {
                        long stamp = File.GetLastWriteTimeUtc(file).Ticks;
                        string etag = "\"" + stamp.ToString("x") + "-" + input.Length.ToString("x") + "\"";
                        bool hashed = Regex.IsMatch(Path.GetFileName(file), "^[a-fA-F0-9]{64}-");
                        string cache = "ETag: " + etag + "\r\nCache-Control: " +
                            (hashed ? "public, max-age=31536000, immutable" : "no-cache") + "\r\n";
                        bool unchanged = false, acceptsGzip = false, hasRange = false;
                        foreach (string line in lines) {
                            if (line.Equals("If-None-Match: " + etag, StringComparison.OrdinalIgnoreCase)) unchanged = true;
                            if (line.StartsWith("Accept-Encoding:", StringComparison.OrdinalIgnoreCase) && line.IndexOf("gzip", StringComparison.OrdinalIgnoreCase) >= 0) acceptsGzip = true;
                            if (line.StartsWith("Range:", StringComparison.OrdinalIgnoreCase)) hasRange = true;
                        }
                        if (unchanged) { Header(stream, "304 Not Modified", cache, 0); return; }
                        if (acceptsGzip && !hasRange && (type.StartsWith("text/javascript") || type.StartsWith("text/html") || type == "application/json")) {
                            byte[] bytes;
                            string key = file + "|" + etag;
                            lock (compressed) {
                                if (!compressed.TryGetValue(key, out bytes)) {
                                    using (MemoryStream output = new MemoryStream()) {
                                        using (GZipStream gzip = new GZipStream(output, CompressionMode.Compress, true)) input.CopyTo(gzip);
                                        bytes = output.ToArray();
                                    }
                                    compressed[key] = bytes;
                                }
                            }
                            Header(stream, "200 OK", "Content-Type: " + type + "\r\nContent-Encoding: gzip\r\nVary: Accept-Encoding\r\n" + cache, bytes.Length);
                            if (first[0] != "HEAD") stream.Write(bytes, 0, bytes.Length);
                            return;
                        }
                        long start = 0, end = input.Length - 1;
                        bool partial = false;
                        foreach (string line in lines) {
                            if (!line.StartsWith("Range: bytes=", StringComparison.OrdinalIgnoreCase)) continue;
                            string[] range = line.Substring(13).Trim().Split('-');
                            long a, b;
                            if (range.Length != 2 || !long.TryParse(range[0], out a) || a < 0 || a >= input.Length ||
                                (range[1].Length > 0 && (!long.TryParse(range[1], out b) || b < a))) {
                                Header(stream, "416 Range Not Satisfiable", "Content-Range: bytes */" + input.Length + "\r\n", 0); return;
                            }
                            start = a;
                            if (range[1].Length > 0 && long.TryParse(range[1], out b)) end = Math.Min(b, end);
                            partial = true;
                            break;
                        }
                        long length = Math.Max(0, end - start + 1);
                        string extra = "Content-Type: " + type + "\r\nAccept-Ranges: bytes\r\n" + cache;
                        if (partial) extra += "Content-Range: bytes " + start + "-" + end + "/" + input.Length + "\r\n";
                        Header(stream, partial ? "206 Partial Content" : "200 OK", extra, length);
                        if (first[0] == "HEAD") return;
                        input.Position = start;
                        byte[] buffer = new byte[65536];
                        while (length > 0) {
                            int read = input.Read(buffer, 0, (int)Math.Min(buffer.Length, length));
                            if (read <= 0) break;
                            stream.Write(buffer, 0, read);
                            length -= read;
                        }
                    }
                }
            }
        } catch (IOException) { } // Disconnects and timeouts are normal for a preview.
          catch (SocketException) { }
          catch (UnauthorizedAccessException) { }
          catch (NotSupportedException) { }
          finally { client.Close(); }
    }
}
