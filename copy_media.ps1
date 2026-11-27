$audioDest = "C:\Users\Khadija'Laptop\.gemini\antigravity\scratch\onederful-year\public\assets\audio"
$videoDest = "C:\Users\Khadija'Laptop\.gemini\antigravity\scratch\onederful-year\public\assets\videos"

if (-not (Test-Path $audioDest)) {
    New-Item -ItemType Directory -Force -Path $audioDest | Out-Null
}
if (-not (Test-Path $videoDest)) {
    New-Item -ItemType Directory -Force -Path $videoDest | Out-Null
}

# Copy Birthday Song
$songSrc = "C:\Users\Khadija'Laptop\Downloads\Happy Birthday Song!!!.mp3"
if (Test-Path $songSrc) {
    Copy-Item -Path $songSrc -Destination "$audioDest\happy-birthday.mp3" -Force
    Write-Output "Copied Birthday Song -> happy-birthday.mp3"
}

# Copy Hasni MP4 Videos
$videoFiles = Get-ChildItem -Path "C:\Users\Khadija'Laptop\Downloads\Hasni" -Filter "*.mp4" | Sort-Object Name
$i = 1

foreach ($v in $videoFiles) {
    $num = ("{0:D2}" -f $i)
    $targetName = "hasni-vid-$num.mp4"
    $targetPath = Join-Path $videoDest $targetName
    Copy-Item -Path $v.FullName -Destination $targetPath -Force
    Write-Output "Copied Video: $($v.Name) -> $targetName"
    $i++
}

Write-Output "Total videos copied: $($i - 1)"
