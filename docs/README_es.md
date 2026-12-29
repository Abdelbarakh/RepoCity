<p align="center"><img src="../assets/logo.png" width="112" alt="RepoCity"></p>

# RepoCity

[English](../README.md) · [العربية](README_ar.md) · [Deutsch](README_de.md) · [Français](README_fr.md) · [हिन्दी](README_hi.md) · **Español** · [Português (Brasil)](README_pt-BR.md) · [简体中文](README_zh-CN.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md)

## Descripción

RepoCity representa el código fuente como una ciudad 3D interactiva: distritos para módulos, edificios para archivos y enlaces para imports detectados. Filtros y gráficos facilitan el análisis. La edición web usa estimaciones léxicas limitadas; el backend local añade AST de Python e historial Git. No ejecuta código; las señales de seguridad son heurísticas.

**TypeScript · React · Three.js · Python · FastAPI**

![RepoCity — Descripción del proyecto](../assets/screenshots/desktop-dark.png)

## Inicio y demostración

- [Abrir demo web](https://abdelbarakh.github.io/RepoCity/)
- [Documentación técnica completa](../README.md)

**Node.js 22+ · Python 3.11+ · Windows PowerShell**

Desde la raíz del repositorio:

```powershell
npm ci
npm run build
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn backend.server:app --host 127.0.0.1 --port 8000
```


## Licencia

[MIT](../LICENSE)

---

Esta introducción localizada complementa la documentación completa en inglés, que es la referencia para instalación, arquitectura, pruebas, límites de seguridad y cambios recientes.

[Documentación en inglés](../README.md)
