<p align="center"><img src="../assets/logo.png" width="112" alt="RepoCity"></p>

# RepoCity

[English](../README.md) · [العربية](README_ar.md) · **Deutsch** · [Français](README_fr.md) · [हिन्दी](README_hi.md) · [Español](README_es.md) · [Português (Brasil)](README_pt-BR.md) · [简体中文](README_zh-CN.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md)

## Überblick

RepoCity stellt Quellcode als interaktive 3D-Stadt dar: Bezirke sind Module, Gebäude sind Dateien, Verbindungen sind erkannte Importe. Filter und Diagramme unterstützen die Analyse. Die Browser-Version arbeitet mit begrenzten, lexikalischen Schätzungen; lokal stehen Python-AST und Git-Verlauf zur Verfügung. Keine Ausführung von Quellcode; Sicherheitsindikatoren sind heuristisch.

**TypeScript · React · Three.js · Python · FastAPI**

![RepoCity — Projektübersicht](../assets/screenshots/desktop-dark.png)

## Starten und ausprobieren

- [Browser-Demo öffnen](https://abdelbarakh.github.io/RepoCity/)
- [Vollständige technische Dokumentation](../README.md)

**Node.js 22+ · Python 3.11+ · Windows PowerShell**

Im Stammverzeichnis des Repositorys:

```powershell
npm ci
npm run build
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn backend.server:app --host 127.0.0.1 --port 8000
```


## Lizenz

[MIT](../LICENSE)

---

Diese lokalisierte Einführung ergänzt die vollständige englische Dokumentation. Installationsschritte, Architektur, Tests, Sicherheitsgrenzen und aktuelle Änderungen sind dort maßgeblich.

[Englische Dokumentation](../README.md)
