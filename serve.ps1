param([int]$Port = 8080)
$ErrorActionPreference = 'Stop'
if (-not ('VaultarisPreviewServer' -as [type])) {
    Add-Type -Path (Join-Path $PSScriptRoot 'preview-server.cs')
}
$server = New-Object VaultarisPreviewServer($PSScriptRoot, $Port)
$server.Start()
Write-Host "Vaultaris preview at http://127.0.0.1:$Port"
Write-Host 'Press Ctrl+C to stop.'
try {
    while ($true) { Start-Sleep -Seconds 1 }
} finally {
    $server.Stop()
}
