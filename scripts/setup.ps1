$ErrorActionPreference = 'Stop'
$project = Split-Path -Parent $PSScriptRoot
Push-Location $project
try {
    if (-not (Test-Path backend/.venv/Scripts/python.exe)) {
        $localPython = 'backend/.python/cpython-3.12-windows-x86_64-none/python.exe'
        if (Test-Path $localPython) {
            & $localPython -m venv backend/.venv
        } elseif (Get-Command py -ErrorAction SilentlyContinue) {
            py -3.12 -m venv backend/.venv
        } elseif (Get-Command python -ErrorAction SilentlyContinue) {
            python -c "import sys; raise SystemExit(sys.version_info[:2] != (3, 12))"
            if ($LASTEXITCODE) { throw 'Install Python 3.12 before running setup.' }
            python -m venv backend/.venv
        } else {
            throw 'Install Python 3.12 before running setup.'
        }
        if ($LASTEXITCODE) { throw 'Could not create the virtual environment. Check your Python 3.12 installation.' }
    }

    if (-not (Test-Path backend/.env)) { Copy-Item backend/.env.example backend/.env }
    if (-not (Test-Path frontend/.env.local)) { Copy-Item frontend/.env.example frontend/.env.local }

    & backend/.venv/Scripts/python.exe -m pip install -r backend/requirements-dev.txt
    if ($LASTEXITCODE) { throw 'Backend dependency installation failed.' }
    Push-Location frontend
    try {
        $npmVersion = npm.cmd --version
        if ($LASTEXITCODE) { throw 'npm version check failed.' }
        if ([version]$npmVersion -lt [version]'11.0') {
            npx.cmd --yes npm@11 ci
        } else {
            npm.cmd ci
        }
        if ($LASTEXITCODE) { throw 'Frontend dependency installation failed.' }
    } finally { Pop-Location }
} finally { Pop-Location }
