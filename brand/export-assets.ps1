# Exporta los PNG de marca con System.Drawing (sin dependencias externas).
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$out = Join-Path $root 'public\assets'  # los assets viven en public/assets desde la migración a Next
if (-not (Test-Path $out)) { New-Item -ItemType Directory -Path $out | Out-Null }

$cream = [System.Drawing.Color]::FromArgb(242, 240, 234)
$deepRed = [System.Drawing.Color]::FromArgb(165, 31, 40)
$obsidian = [System.Drawing.Color]::FromArgb(17, 17, 17)
$grid = [System.Drawing.Color]::FromArgb(13, 242, 240, 234)

function New-Bitmap([int]$w, [int]$h, [System.Drawing.Color]$bg) {
  $bmp = New-Object System.Drawing.Bitmap($w, $h)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $g.Clear($bg)
  return @{ bmp = $bmp; g = $g }
}

function Draw-Mark([System.Drawing.Graphics]$g, [int]$size, [int]$x, [int]$y, [int]$markSize, [System.Drawing.Color]$color) {
  $s = $markSize / 120.0
  $pen = New-Object System.Drawing.Pen($color, [single](12 * $s))
  $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Square
  $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Square
  $ox = [single]$x
  $oy = [single]$y
  $g.DrawLine($pen, $ox + 25 * $s, $oy + 39 * $s, $ox + 95 * $s, $oy + 39 * $s)
  $g.DrawLine($pen, $ox + 25 * $s, $oy + 81 * $s, $ox + 95 * $s, $oy + 81 * $s)
  $g.DrawLine($pen, $ox + 36 * $s, $oy + 91 * $s, $ox + 84 * $s, $oy + 29 * $s)
  $pen.Dispose()
}

function Save-Png($ctx, [string]$name) {
  $ctx.bmp.Save((Join-Path $out $name), [System.Drawing.Imaging.ImageFormat]::Png)
  $ctx.g.Dispose()
  $ctx.bmp.Dispose()
  Write-Host "OK $name"
}

# favicon-32.png
$c = New-Bitmap 32 32 $cream
Draw-Mark $c.g 32 0 0 32 $deepRed
Save-Png $c 'favicon-32.png'

# favicon-192.png
$c = New-Bitmap 192 192 $cream
Draw-Mark $c.g 192 0 0 192 $deepRed
Save-Png $c 'favicon-192.png'

# apple-touch-icon.png (iOS redondea automáticamente)
$c = New-Bitmap 180 180 $cream
Draw-Mark $c.g 180 0 0 180 $deepRed
Save-Png $c 'apple-touch-icon.png'

# profile-320.png para Instagram
$c = New-Bitmap 320 320 $cream
Draw-Mark $c.g 320 35 35 250 $deepRed
Save-Png $c 'ig-profile.png'

# og-image.png 1200x630
$c = New-Bitmap 1200 630 $obsidian
$g = $c.g
$gridPen = New-Object System.Drawing.Pen($grid, 1)
for ($x = 0; $x -le 1200; $x += 56) { $g.DrawLine($gridPen, $x, 0, $x, 630) }
for ($y = 0; $y -le 630; $y += 56) { $g.DrawLine($gridPen, 0, $y, 1200, $y) }
$gridPen.Dispose()

Draw-Mark $g 300 80 165 300 $cream

$titleFont = New-Object System.Drawing.Font('Segoe UI', 76, [System.Drawing.FontStyle]::Bold)
$regFont = New-Object System.Drawing.Font('Segoe UI', 28, [System.Drawing.FontStyle]::Bold)
$subFont = New-Object System.Drawing.Font('Segoe UI', 34, [System.Drawing.FontStyle]::Regular)
$smallFont = New-Object System.Drawing.Font('Segoe UI', 20, [System.Drawing.FontStyle]::Regular)
$g.DrawString('KAEL CORE', $titleFont, (New-Object System.Drawing.SolidBrush($cream)), 440, 205)
$g.DrawString([char]0x00AE, $regFont, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 90, 85))), 860, 208)
$g.DrawString('Landing pages y webs a medida', $subFont, (New-Object System.Drawing.SolidBrush($cream)), 440, 300)
$g.DrawString('KAELCORE143.COM  |  COLOMBIA', $smallFont, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(166, 166, 166))), 440, 365)
$titleFont.Dispose(); $regFont.Dispose(); $subFont.Dispose(); $smallFont.Dispose()
Save-Png $c 'og-image.png'
