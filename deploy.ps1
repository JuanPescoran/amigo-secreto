# Despliega a GitHub Pages con la cuenta personal JuanPescoran.
# Uso (PowerShell, dentro de esta carpeta):  .\deploy.ps1
$ErrorActionPreference = 'Stop'
$Repo = 'amigo-secreto'
$User = 'JuanPescoran'

gh auth switch --user $User
$who = gh api user --jq .login
if ($who -ne $User) { throw "gh esta con la cuenta '$who', no con $User. Corre: gh auth login" }

if (-not (Test-Path .git)) { git init -b main }
git config user.name  $User
git config user.email "$User@users.noreply.github.com"
git add .
git commit -m "Amigo secreto Grupo KFC"

gh repo create "$User/$Repo" --public --source . --remote origin --push
gh api -X POST "repos/$User/$Repo/pages" -f "source[branch]=main" -f "source[path]=/docs"

Write-Host "Listo. En 1-2 minutos: https://$($User.ToLower()).github.io/$Repo/"
