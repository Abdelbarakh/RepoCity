<p align="center"><img src="../assets/logo.png" width="112" alt="RepoCity"></p>

# RepoCity

[English](../README.md) · [العربية](README_ar.md) · [Deutsch](README_de.md) · [Français](README_fr.md) · [हिन्दी](README_hi.md) · [Español](README_es.md) · [Português (Brasil)](README_pt-BR.md) · [简体中文](README_zh-CN.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · **Türkçe**

## Genel bakış

RepoCity, kaynak kodunu etkileşimli bir 3B şehir olarak gösterir: bölgeler modülleri, binalar dosyaları, bağlantılar algılanan içe aktarmaları temsil eder. Filtreler ve grafikler analizi destekler. Tarayıcı sürümü sınırlı sözcüksel tahminler kullanır; yerel sürüm Python AST ve Git geçmişi sunar. Kaynak kodu çalıştırılmaz; güvenlik göstergeleri sezgiseldir.

**TypeScript · React · Three.js · Python · FastAPI**

![RepoCity — Proje görünümü](../assets/screenshots/desktop-dark.png)

## Başlatma ve deneme

- [Tarayıcı demosunu aç](https://abdelbarakh.github.io/RepoCity/)
- [Tam teknik dokümantasyon](../README.md)

**Node.js 22+ · Python 3.11+ · Windows PowerShell**

Depo kök dizininde:

```powershell
npm ci
npm run build
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn backend.server:app --host 127.0.0.1 --port 8000
```


## Lisans

[MIT](../LICENSE)

---

Bu yerelleştirilmiş giriş, İngilizce teknik dokümantasyonu tamamlar. Kurulum, mimari, testler, güvenlik sınırları ve güncel değişiklikler için İngilizce belge esas alınır.

[İngilizce dokümantasyon](../README.md)
