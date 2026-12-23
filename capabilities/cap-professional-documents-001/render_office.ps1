param(
    [Parameter(Mandatory=$true)][string]$DocxPath,
    [Parameter(Mandatory=$true)][string]$PptxPath,
    [Parameter(Mandatory=$true)][string]$OutDir
)

$ErrorActionPreference = 'Stop'

$docxFull = (Resolve-Path $DocxPath).Path
$pptxFull = (Resolve-Path $PptxPath).Path
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
$outFull = (Resolve-Path $OutDir).Path

$docxPdf = Join-Path $outFull 'proposal-rendered.pdf'
$pptxPdf = Join-Path $outFull 'pitch-rendered.pdf'
$pptxSlidesDir = Join-Path $outFull 'pptx-slides'
New-Item -ItemType Directory -Force -Path $pptxSlidesDir | Out-Null

# 1. Render DOCX -> PDF via Microsoft Word COM (read-only, no macros)
$word = $null
$doc = $null
try {
    $word = New-Object -ComObject Word.Application
    $word.Visible = $false
    $word.DisplayAlerts = 0
    $word.AutomationSecurity = 3  # msoAutomationSecurityForceDisable
    $word.Options.ConfirmConversions = $false
    $doc = $word.Documents.Open($docxFull, $false, $true, $false)
    $doc.ExportAsFixedFormat($docxPdf, 17, $false, 0, 0, 1, 1, 0, $false, $true, 0, $true, $true, $false)
    Write-Output ("DOCX_PAGES=" + $doc.ComputeStatistics(2))
    Write-Output "DOCX_PDF=$docxPdf"
} finally {
    if ($null -ne $doc) { $doc.Close([ref]$false) | Out-Null; [System.Runtime.InteropServices.Marshal]::ReleaseComObject($doc) | Out-Null }
    if ($null -ne $word) { $word.Quit() | Out-Null; [System.Runtime.InteropServices.Marshal]::ReleaseComObject($word) | Out-Null }
}

# 2. Render PPTX -> PDF & PNG slides via Microsoft PowerPoint COM (read-only, no macros)
$ppt = $null
$pres = $null
try {
    $ppt = New-Object -ComObject PowerPoint.Application
    $ppt.AutomationSecurity = 3  # msoAutomationSecurityForceDisable
    # WithWindow = msoFalse (0), ReadOnly = msoTrue (-1), Untitled = msoFalse (0)
    $pres = $ppt.Presentations.Open($pptxFull, -1, 0, 0)
    $pres.SaveAs($pptxPdf, 32)  # ppSaveAsPDF = 32
    $slideCount = $pres.Slides.Count
    for ($i = 1; $i -le $slideCount; $i++) {
        $pngPath = Join-Path $pptxSlidesDir ("slide-{0:D2}.png" -f $i)
        $pres.Slides.Item($i).Export($pngPath, 'PNG', 1600, 900)
    }
    Write-Output "PPTX_PDF=$pptxPdf"
    Write-Output "PPTX_SLIDES_COUNT=$slideCount"
} finally {
    if ($null -ne $pres) { $pres.Close() | Out-Null; [System.Runtime.InteropServices.Marshal]::ReleaseComObject($pres) | Out-Null }
    if ($null -ne $ppt) { $ppt.Quit() | Out-Null; [System.Runtime.InteropServices.Marshal]::ReleaseComObject($ppt) | Out-Null }
}

[System.GC]::Collect()
[System.GC]::WaitForPendingFinalizers()
