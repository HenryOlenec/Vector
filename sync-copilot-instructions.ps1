<#
.SYNOPSIS
    Syncs shared Copilot instructions from SFDX-Project-Template to a project repo.

.DESCRIPTION
    Copies shared instruction files, skills, hooks, and agents from the template repo
    to a target project repo. Does NOT overwrite project-local files:
      - copilot-instructions.md (project-specific config)
      - memory-decisions.instructions.md (project-local)
      - memory-status.instructions.md (project-local)

.PARAMETER TargetRepo
    Path to the target project repo. Defaults to current directory.

.PARAMETER TemplateRepo
    Path to the SFDX-Project-Template repo. Defaults to sibling directory.

.EXAMPLE
    .\sync-copilot-instructions.ps1 -TargetRepo C:\projects\MyProject
    .\sync-copilot-instructions.ps1  # uses current directory as target
#>
param(
    [string]$TargetRepo = (Get-Location).Path,
    [string]$TemplateRepo = $PSScriptRoot
)

$ErrorActionPreference = "Stop"

# Resolve to the template .github folder
$templateGitHub = Join-Path $TemplateRepo ".github"
$targetGitHub = Join-Path $TargetRepo ".github"

if (-not (Test-Path $templateGitHub)) {
    Write-Error "Template .github/ not found at: $templateGitHub"
    exit 1
}

# Files that are project-local and should never be overwritten
$localFiles = @(
    "copilot-instructions.md",
    "instructions\memory-decisions.instructions.md",
    "instructions\memory-status.instructions.md"
)

$copied = 0
$skipped = 0
$created = 0

Write-Host "`n=== Syncing Copilot Instructions ===" -ForegroundColor Cyan
Write-Host "From: $templateGitHub"
Write-Host "To:   $targetGitHub`n"

# Get all files from template .github/
$templateFiles = Get-ChildItem -Path $templateGitHub -Recurse -File

foreach ($file in $templateFiles) {
    $relativePath = $file.FullName.Substring($templateGitHub.Length + 1)
    $targetPath = Join-Path $targetGitHub $relativePath

    # Check if this is a project-local file
    $isLocal = $localFiles | Where-Object { $relativePath -eq $_ }

    if ($isLocal) {
        if (Test-Path $targetPath) {
            Write-Host "  SKIP (local)  $relativePath" -ForegroundColor Yellow
            $skipped++
        } else {
            # Create from template if it doesn't exist yet
            $targetDir = Split-Path $targetPath -Parent
            if (-not (Test-Path $targetDir)) {
                New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
            }
            Copy-Item $file.FullName $targetPath -Force
            Write-Host "  NEW  (local)  $relativePath" -ForegroundColor Green
            $created++
        }
    } else {
        # Shared file — always overwrite
        $targetDir = Split-Path $targetPath -Parent
        if (-not (Test-Path $targetDir)) {
            New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
        }
        Copy-Item $file.FullName $targetPath -Force
        Write-Host "  SYNC (shared) $relativePath" -ForegroundColor White
        $copied++
    }
}

Write-Host "`n=== Summary ===" -ForegroundColor Cyan
Write-Host "  Synced:  $copied shared files"
Write-Host "  Created: $created new local files"
Write-Host "  Skipped: $skipped existing local files"
Write-Host ""
