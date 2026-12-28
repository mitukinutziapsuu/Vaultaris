$ErrorActionPreference = 'Stop'
$root = [System.IO.Path]::GetFullPath($PSScriptRoot)
$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 8080)
$types = @{
    '.html' = 'text/html; charset=utf-8'
    '.js' = 'text/javascript; charset=utf-8'
    '.json' = 'application/json'
    '.png' = 'image/png'
    '.jpg' = 'image/jpeg'
    '.webp' = 'image/webp'
    '.ogg' = 'audio/ogg'
    '.mp3' = 'audio/mpeg'
    '.wav' = 'audio/wav'
    '.ttf' = 'font/ttf'
    '.woff2' = 'font/woff2'
    '.wasm' = 'application/wasm'
}
$listener.Start()
Write-Host 'Vaultaris preview at http://127.0.0.1:8080'
Write-Host 'Press Ctrl+C to stop.'
try {
    while ($true) {
        $client = $listener.AcceptTcpClient()
        try {
            $client.ReceiveTimeout = 3000
            $stream = $client.GetStream()
            $reader = [System.IO.StreamReader]::new($stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
            $request = $reader.ReadLine()
            if (-not $request) { continue }
            while ($null -ne ($line = $reader.ReadLine()) -and $line.Length -gt 0) {}
            $parts = $request.Split(' ')
            if ($parts.Length -lt 2) { continue }
            $name = [Uri]::UnescapeDataString($parts[1].Split('?')[0])
            if ($name -eq '/') { $name = '/index.html' }
            $relative = $name.TrimStart('/').Replace('/', [System.IO.Path]::DirectorySeparatorChar)
            $file = [System.IO.Path]::GetFullPath([System.IO.Path]::Combine($root, $relative))
            if (-not $file.StartsWith($root + [System.IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase) -or -not [System.IO.File]::Exists($file)) {
                $header = [System.Text.Encoding]::ASCII.GetBytes("HTTP/1.1 404 Not Found`r`nContent-Length: 0`r`nConnection: close`r`n`r`n")
                $stream.Write($header, 0, $header.Length)
                continue
            }
            $extension = [System.IO.Path]::GetExtension($file).ToLowerInvariant()
            $type = if ($types.ContainsKey($extension)) { $types[$extension] } else { 'application/octet-stream' }
            $fileStream = [System.IO.File]::OpenRead($file)
            try {
                $header = [System.Text.Encoding]::ASCII.GetBytes("HTTP/1.1 200 OK`r`nContent-Type: $type`r`nContent-Length: $($fileStream.Length)`r`nConnection: close`r`n`r`n")
                $stream.Write($header, 0, $header.Length)
                if ($parts[0] -ne 'HEAD') { $fileStream.CopyTo($stream) }
            } finally { $fileStream.Dispose() }
        } catch { Write-Warning $_.Exception.Message } finally { $client.Close() }
    }
} finally {
    $listener.Stop()
}
