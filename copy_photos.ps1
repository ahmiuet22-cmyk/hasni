$src = "C:\Users\Khadija'Laptop\Downloads\Hasni"
$dest = "C:\Users\Khadija'Laptop\.gemini\antigravity\scratch\onederful-year\public\assets\photos"

if (-not (Test-Path $dest)) {
    New-Item -ItemType Directory -Force -Path $dest | Out-Null
}

$files = Get-ChildItem -Path $src -Filter "*.jpeg" | Sort-Object Name
$i = 1

foreach ($f in $files) {
    $num = ("{0:D2}" -f $i)
    $targetName = "hasni-$num.jpg"
    $targetPath = Join-Path $dest $targetName
    Copy-Item -Path $f.FullName -Destination $targetPath -Force
    Write-Output "Copied: $($f.Name) -> $targetName"
    $i++
}

Write-Output "Total photos copied: $($i - 1)"
