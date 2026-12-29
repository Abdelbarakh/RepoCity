<p align="center"><img src="../assets/logo.png" width="112" alt="RepoCity"></p>

# RepoCity

[English](../README.md) · [العربية](README_ar.md) · [Deutsch](README_de.md) · [Français](README_fr.md) · [हिन्दी](README_hi.md) · [Español](README_es.md) · [Português (Brasil)](README_pt-BR.md) · [简体中文](README_zh-CN.md) · **日本語** · [한국어](README_ko.md) · [Türkçe](README_tr.md)

## 概要

RepoCity はソースコードを対話型 3D 都市として表現します。地区はモジュール、建物はファイル、接続は検出されたインポートです。フィルターとチャートを備えます。ブラウザ版は限定的な字句推定、ローカル版は Python AST と Git 履歴を使用します。コードを実行せず、セキュリティ指標はヒューリスティックです。

**TypeScript · React · Three.js · Python · FastAPI**

![RepoCity — プロジェクト概要](../assets/screenshots/desktop-dark.png)

## 使い方・デモ

- [ブラウザ版デモを開く](https://abdelbarakh.github.io/RepoCity/)
- [完全な技術ドキュメント](../README.md)

**Node.js 22+ · Python 3.11+ · Windows PowerShell**

リポジトリのルートディレクトリで実行します：

```powershell
npm ci
npm run build
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn backend.server:app --host 127.0.0.1 --port 8000
```


## ライセンス

[MIT](../LICENSE)

---

この日本語版は英語の完全なドキュメントを補足する紹介です。インストール、構成、テスト、セキュリティ上の制約、最新の変更は英語 README を参照してください。

[英語ドキュメント](../README.md)
