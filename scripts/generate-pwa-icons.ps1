$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$output = Join-Path $root "public\pwa"

New-Item -ItemType Directory -Force -Path $output | Out-Null

function New-ZiroIcon {
    param(
        [int]$Size,
        [string]$FileName
    )

    $bitmap = [System.Drawing.Bitmap]::new(
        $Size, $Size
    )

    $graphics = [System.Drawing.Graphics]::FromImage(
        $bitmap
    )

    $green = [System.Drawing.SolidBrush]::new(
        [System.Drawing.ColorTranslator]::FromHtml(
            "#239B70"
        )
    )

    $gold = [System.Drawing.SolidBrush]::new(
        [System.Drawing.ColorTranslator]::FromHtml(
            "#E8B86D"
        )
    )

    $pen = [System.Drawing.Pen]::new(
        [System.Drawing.Color]::White,
        [single]($Size * 0.078)
    )

    try {
        $graphics.SmoothingMode = `
            [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias

        $graphics.Clear(
            [System.Drawing.ColorTranslator]::FromHtml(
                "#153D32"
            )
        )

        $graphics.FillEllipse(
            $green,
            [single]($Size * 0.15),
            [single]($Size * 0.15),
            [single]($Size * 0.70),
            [single]($Size * 0.70)
        )

        $pen.StartCap = `
            [System.Drawing.Drawing2D.LineCap]::Round

        $pen.EndCap = `
            [System.Drawing.Drawing2D.LineCap]::Round

        $pen.LineJoin = `
            [System.Drawing.Drawing2D.LineJoin]::Round

        $points = [System.Drawing.PointF[]]@(
            [System.Drawing.PointF]::new(
                ($Size * 0.32), ($Size * 0.32)
            ),
            [System.Drawing.PointF]::new(
                ($Size * 0.68), ($Size * 0.32)
            ),
            [System.Drawing.PointF]::new(
                ($Size * 0.32), ($Size * 0.68)
            ),
            [System.Drawing.PointF]::new(
                ($Size * 0.68), ($Size * 0.68)
            )
        )

        $graphics.DrawLines($pen, $points)

        $graphics.FillEllipse(
            $gold,
            [single]($Size * 0.68),
            [single]($Size * 0.21),
            [single]($Size * 0.09),
            [single]($Size * 0.09)
        )

        $path = Join-Path $output $FileName

        $bitmap.Save(
            $path,
            [System.Drawing.Imaging.ImageFormat]::Png
        )

        Write-Host "Created $FileName"
    }
    finally {
        $pen.Dispose()
        $gold.Dispose()
        $green.Dispose()
        $graphics.Dispose()
        $bitmap.Dispose()
    }
}

New-ZiroIcon -Size 192 -FileName "icon-192.png"

New-ZiroIcon -Size 512 -FileName "icon-512.png"

New-ZiroIcon -Size 512 -FileName "icon-maskable-512.png"