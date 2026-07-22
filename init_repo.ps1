# Kısa yardımcı betik: Downloads altındaki `uretim-erp.html` dosyasını proje köküne kopyalar, git init ve ilk commit yapar.
$src = 'C:\Users\Lenovo\Downloads\uretim-erp.html'
$dest = Join-Path $PSScriptRoot 'uretim-erp.html'

if (Test-Path $src) {
    Copy-Item $src -Destination $dest -Force
    Write-Host "Dosya kopyalandı: $dest"
} else {
    Write-Host "Kaynak dosya bulunamadı: $src"
    Write-Host "Lütfen `uretim-erp.html` dosyasını proje köküne elle kopyalayın ve devam edin."
}

if (-not (Test-Path (Join-Path $PSScriptRoot '.git')) ){
    git init
    git add .
    git commit -m "Initial import"
    Write-Host "Git başlatıldı ve ilk commit yapıldı. Uzak repo eklemek için:"
    Write-Host "git remote add origin https://github.com/username/repo.git"
    Write-Host "git branch -M main"
    Write-Host "git push -u origin main"
} else {
    Write-Host "Zaten git deposu mevcut."
}
