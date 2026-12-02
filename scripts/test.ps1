$ErrorActionPreference = 'Stop'
$project = Split-Path -Parent $PSScriptRoot
Push-Location (Join-Path $project 'backend')
try {
    & .venv/Scripts/python.exe -m pytest
    if ($LASTEXITCODE) { throw 'Backend tests failed.' }
} finally { Pop-Location }
Push-Location (Join-Path $project 'frontend')
try {
    npm.cmd test
    if ($LASTEXITCODE) { throw 'Frontend tests failed.' }
} finally { Pop-Location }