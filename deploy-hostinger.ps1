# deploy-hostinger.ps1
# Script para automatizar a compilação e publicação da landing page na branch 'deploy' (Hostinger)

$ErrorActionPreference = 'Stop'

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  Iniciando Deploy para Hostinger (Angular)" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan

# 1. Executar build de produção
Write-Host "`n[1/6] Executando npm run build..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Error "Falha na compilação do projeto Angular. Deploy abortado."
    exit $LASTEXITCODE
}

# 2. Confirmar a existência dos arquivos compilados
$distPath = "dist/armazemtc/browser"
$indexPath = Join-Path $distPath "index.html"
$htaccessPath = Join-Path $distPath ".htaccess"

Write-Host "`n[2/6] Validando estrutura em $distPath..." -ForegroundColor Yellow
if (-not (Test-Path $indexPath)) {
    Write-Error "Erro: index.html não foi encontrado em $distPath. Deploy abortado."
    exit 1
}

if (-not (Test-Path $htaccessPath)) {
    Write-Warning "Aviso: .htaccess não encontrado em $distPath."
}

# 3. Preparar worktree temporário para a branch 'deploy'
$worktreePath = ".git/deploy-worktree"

if (Test-Path $worktreePath) {
    Write-Host "Removendo worktree antigo em $worktreePath..." -ForegroundColor Gray
    git worktree remove $worktreePath --force 2>$null
    if (Test-Path $worktreePath) {
        Remove-Item -Path $worktreePath -Recurse -Force
    }
}

Write-Host "`n[3/6] Criando worktree na branch 'deploy'..." -ForegroundColor Yellow
git worktree add $worktreePath deploy

try {
    # 4. Limpar conteúdo anterior da branch deploy (preservando o arquivo .git do worktree)
    Write-Host "`n[4/6] Atualizando conteúdo do build na branch 'deploy'..." -ForegroundColor Yellow
    Get-ChildItem -Path $worktreePath -Force | Where-Object { $_.Name -ne '.git' } | Remove-Item -Recurse -Force

    # Copiar todos os arquivos e pastas (incluindo ocultos como .htaccess) do build
    Get-ChildItem -Path $distPath -Force | Copy-Item -Destination $worktreePath -Recurse -Force

    # 5. Criar commit se houver alterações
    Write-Host "`n[5/6] Verificando e comitando alterações..." -ForegroundColor Yellow
    git -C $worktreePath add -A

    $gitStatus = git -C $worktreePath status --porcelain
    if ($gitStatus) {
        $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
        git -C $worktreePath commit -m "deploy: publish production build ($timestamp)"
        
        # 6. Realizar push para o repositório remoto
        Write-Host "`n[6/6] Enviando branch 'deploy' para origin deploy..." -ForegroundColor Yellow
        git -C $worktreePath push origin deploy
        Write-Host "`n[SUCESSO] Build de produção publicado com sucesso na branch 'deploy'!" -ForegroundColor Green
    } else {
        Write-Host "`n[INFO] Nenhuma alteração detectada no build. Branch 'deploy' já está atualizada." -ForegroundColor Cyan
    }
}
finally {
    # Sempre limpar o worktree ao finalizar ou em caso de erro
    Write-Host "`nLimpando ambiente temporário de worktree..." -ForegroundColor Gray
    git worktree remove $worktreePath --force 2>$null
    if (Test-Path $worktreePath) {
        Remove-Item -Path $worktreePath -Recurse -Force
    }
}

Write-Host "`n==========================================" -ForegroundColor Cyan
Write-Host "  Deploy concluído!" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
