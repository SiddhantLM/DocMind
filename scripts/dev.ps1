param(
    [ValidateSet('Compose', 'Existing', 'None')]
    [string]$Database = 'Compose',
    [switch]$WithoutDatabase
)

if ($WithoutDatabase) { $Database = 'None' }

$ErrorActionPreference = 'Stop'
$project = Split-Path -Parent $PSScriptRoot
Push-Location $project
try {
    if (-not (Test-Path backend/.venv/Scripts/python.exe)) { throw 'Run scripts/setup.ps1 first.' }
    if ($Database -eq 'Compose') {
        if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
            throw 'Install Docker Desktop, use -Database Existing for configured PostgreSQL, or use -WithoutDatabase.'
        }
        docker compose up -d --wait postgres
        if ($LASTEXITCODE) { throw 'PostgreSQL did not start.' }
    }
    if ($Database -ne 'None') {
        Push-Location backend
        try {
            & .venv/Scripts/python.exe -m alembic upgrade head
            if ($LASTEXITCODE) { throw 'Database migration failed.' }
        } finally { Pop-Location }
    }
    $backend = Start-Process -FilePath (Join-Path $project 'backend/.venv/Scripts/python.exe') -ArgumentList '-m', 'app' -WorkingDirectory (Join-Path $project 'backend') -WindowStyle Hidden -PassThru
    try {
        Push-Location frontend
        try { npm.cmd run dev } finally { Pop-Location }
        if ($LASTEXITCODE) { throw 'Frontend development server exited with an error.' }
    } finally {
        if (-not $backend.HasExited) { Stop-Process -Id $backend.Id }
    }
} finally { Pop-Location }
