# Uretim ERP - Live Editor

Bu küçük proje `uretim-erp.html` dosyanızı yerelde bir web editörü üzerinden düzenlemenizi ve her kaydetmede yerel git ile commit etmenizi sağlar. Ayrıca uzak GitHub reposuna push ederek online sürümlemeyi etkinleştirebilirsiniz.

Kurulum (Windows):

1. Node.js yüklü olduğundan emin olun (14+ önerilir).
2. Proje klasörüne gidin:

```powershell
cd path\to\uretim-erp-live
```

3. Bağımlılıkları yükleyin:

```powershell
npm install
```

4. Eğer elinizde `uretim-erp.html` varsa proje köküne kopyalayın. Hızlı kopyalama için `init_repo.ps1` betiğini kullanabilirsiniz:

```powershell
.\init_repo.ps1
```

5. Sunucuyu çalıştırın:

```powershell
npm start
```

6. Tarayıcıda `http://localhost:3000` adresini açın. Editor otomatik olarak `uretim-erp.html` yükler.

GitHub ile senkronizasyon:

- Yerelde ilk commit için `init_repo.ps1` betiği git init ve ilk commit yapar.
- Uzaktaki repoyu (ör. `https://github.com/username/repo.git`) oluşturduktan sonra PowerShell'de:

```powershell
git remote add origin https://github.com/username/repo.git
git branch -M main
git push -u origin main
```

Not: Push sırasında kimlik doğrulaması gerekecektir. Git Credential Manager veya kişisel erişim belirteci (PAT) kullanabilirsiniz.

Güvenlik:

- Bu sunucu yerel bir geliştirme yardımcı aracıdır. İnternete açmamanızı öneririz veya uygun kimlik doğrulama ekleyin.
