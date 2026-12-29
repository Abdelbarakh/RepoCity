<p align="center"><img src="../assets/logo.png" width="112" alt="RepoCity"></p>

# RepoCity

[English](../README.md) · [العربية](README_ar.md) · [Deutsch](README_de.md) · **Français** · [हिन्दी](README_hi.md) · [Español](README_es.md) · [Português (Brasil)](README_pt-BR.md) · [简体中文](README_zh-CN.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md)

## Présentation

RepoCity représente le code source comme une ville 3D interactive : quartiers pour les modules, bâtiments pour les fichiers, liens pour les imports détectés. Filtres et graphiques facilitent l'analyse. La version web utilise des estimations lexicales limitées ; le backend local ajoute AST Python et historique Git. Aucun code source exécuté ; les signaux de sécurité sont heuristiques.

**TypeScript · React · Three.js · Python · FastAPI**

![RepoCity — Présentation du projet](../assets/screenshots/desktop-dark.png)

## Démarrage et démonstration

- [Ouvrir la démo web](https://abdelbarakh.github.io/RepoCity/)
- [Documentation technique complète](../README.md)

**Node.js 22+ · Python 3.11+ · Windows PowerShell**

Depuis la racine du dépôt :

```powershell
npm ci
npm run build
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn backend.server:app --host 127.0.0.1 --port 8000
```


## Licence

[MIT](../LICENSE)

---

Cette introduction localisée complète la documentation anglaise intégrale, qui reste la référence pour l'installation, l'architecture, les tests, les limites de sécurité et les mises à jour.

[Documentation anglaise](../README.md)
