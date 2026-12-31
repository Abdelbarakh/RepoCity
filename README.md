<p align="center"><img src="assets/logo.png" width="160" alt="RepoCity — geometric city mosaic logo"></p>
<h1 align="center">RepoCity</h1>
<p align="center"><strong>Map your code. Understand your architecture.</strong></p>
<p align="center">A Zellij Studio project by <a href="https://github.com/Abdelbarakh">Abdelbarakh</a> · v0.1.0</p>
<p align="center">
  <a href="https://abdelbarakh.github.io/RepoCity/"><img src="https://img.shields.io/badge/Live%20App-Open-426A90?style=flat-square" alt="Open live app"></a>
  <a href="https://github.com/Abdelbarakh/RepoCity/actions/workflows/ci.yml"><img src="https://github.com/Abdelbarakh/RepoCity/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&amp;logoColor=white&amp;style=flat-square" alt="TypeScript">
  <img src="https://img.shields.io/badge/Python-3776AB?logo=python&amp;logoColor=white&amp;style=flat-square" alt="Python">
  <img src="https://img.shields.io/badge/React-20232A?logo=react&amp;logoColor=61DAFB&amp;style=flat-square" alt="React">
  <img src="https://img.shields.io/badge/version-0.1.0-426A90?style=flat-square" alt="Version 0.1.0">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-D0A45D?style=flat-square" alt="MIT License"></a>
</p>
<p align="center"><a href="https://abdelbarakh.github.io/RepoCity/"><strong>Launch web app</strong></a> · <a href="#quick-start-windows">Run locally</a> · <a href="#features">Features</a> · <a href="#architecture">Architecture</a> · <a href="#limitations">Limitations</a></p>

<!-- zellij-language-nav -->
**English** · [العربية](docs/README_ar.md) · [Deutsch](docs/README_de.md) · [Français](docs/README_fr.md) · [हिन्दी](docs/README_hi.md) · [Español](docs/README_es.md) · [Português (Brasil)](docs/README_pt-BR.md) · [简体中文](docs/README_zh-CN.md) · [日本語](docs/README_ja.md) · [한국어](docs/README_ko.md) · [Türkçe](docs/README_tr.md)
<!-- /zellij-language-nav -->

**Case study:** [Engineering case study](docs/CASE_STUDY.md) · [Portfolio overview](https://abdelbarakh.github.io/case-studies/repocity/)

A local-first software intelligence workbench. Explore a codebase as a 3D city, filter its metrics, and inspect local import relationships. Original Swiss Minimal design.

![RepoCity desktop — dark theme](assets/screenshots/desktop-dark.png)

[Light theme](assets/screenshots/desktop.png) · [Mobile dark](assets/screenshots/mobile-dark.png)

[Mobile layout](assets/screenshots/mobile.png)


**Zellij Studio · [Project website](https://abdelbarakh.github.io/RepoCity/about/)** · [Share feedback](https://github.com/Abdelbarakh/RepoCity/issues)


<!-- technical-navigation:start -->
**Engineering & technical documentation:** [Engineering quality](docs/ENGINEERING.md) · [Architecture & data flow](docs/ARCHITECTURE.md) · [Inline workflow diagram](#architecture) · [Engineering case study](docs/CASE_STUDY.md) · [CI & build status](https://github.com/Abdelbarakh/RepoCity/actions) · [Tests & verification](#development)
<!-- technical-navigation:end -->

<!-- platform-access:start -->
## Downloads & quick install

[![Windows: Source](docs/platform-badges/windows.svg)](#quick-start-windows) [![Linux: Source](https://img.shields.io/badge/Linux-Source-555555?style=for-the-badge&logo=linux&logoColor=white)](#quick-start-windows) [![macOS: Source](https://img.shields.io/badge/macOS-Source-555555?style=for-the-badge&logo=apple&logoColor=white)](#quick-start-windows) [![Android: Browser](https://img.shields.io/badge/Android-Browser-21834F?style=for-the-badge&logo=android&logoColor=white)](https://abdelbarakh.github.io/RepoCity/) [![iOS: Browser](https://img.shields.io/badge/iOS-Browser-555555?style=for-the-badge&logo=apple&logoColor=white)](https://abdelbarakh.github.io/RepoCity/) [![Web: Open](https://img.shields.io/badge/Web-Open-165DAB?style=for-the-badge&logo=googlechrome&logoColor=white)](https://abdelbarakh.github.io/RepoCity/)

- **Desktop:** [Run from source](#quick-start-windows) with Node.js / Python; Windows, Linux and macOS are source-based targets, not published native installers. Compatibility and test coverage vary by OS.
- **Mobile / Web:** [Open the browser edition](https://abdelbarakh.github.io/RepoCity/) on Android, iPhone/iPad or desktop. The browser edition is not a native APK or iOS app; see the project limitations below.

![Google Play: Not listed](https://img.shields.io/badge/Google%20Play-Not%20listed-666666?style=for-the-badge&logo=googleplay&logoColor=white) ![App Store: Not listed](https://img.shields.io/badge/App%20Store-Not%20listed-666666?style=for-the-badge&logo=appstore&logoColor=white)

No verified store listing is linked. Store badges indicate availability status, not download buttons.
<!-- platform-access:end -->

## Zellij Studio

Part of a growing family of independent engineering tools. The shared identity pairs understated, functional interfaces with Moroccan-inspired geometric mosaic marks. See also [ZellijProcess](https://github.com/Abdelbarakh/ZellijProcess).

## Online browser edition

Open [RepoCity on GitHub Pages](https://abdelbarakh.github.io/RepoCity/). Explore the sample project, import a local source folder without uploading its contents, or analyze up to 200 source files from a public GitHub repository (subject to network access and public GitHub API limits). The online edition uses lexical estimates rather than Python AST and does not include Git history. For the full local backend, follow the instructions below.

## Quick start (Windows)

1. Clone this repository, or extract the packaged source ZIP into a folder. If `dist/` is absent, run `npm ci` and `npm run build` first (Node.js 22+).
2. Install Python 3.11+ and Git (Git is needed only for GitHub imports).
3. Double-click `start-windows.bat`. The first run creates a virtual environment and installs the Python dependencies. A browser opens at http://127.0.0.1:8000.
4. Choose **Import repository** and select a local source folder or enter a public GitHub repository HTTPS URL.

Alternatively, from PowerShell:

    py -m venv .venv
    .\.venv\Scripts\python.exe -m pip install -r requirements.txt
    .\.venv\Scripts\python.exe -m uvicorn backend.server:app --host 127.0.0.1 --port 8000

Then open http://127.0.0.1:8000. Linux/macOS users can run `bash start.sh`.

The packaged ZIP includes the built frontend. A source checkout requires Node.js and the build step when `dist/` is absent.

## Features
- Complete light and dark themes, including the 3D city, charts and persistent theme preference.
- Orbit, zoom, reset and pick individual buildings in a genuine Three.js scene.
- District = module; building = source file; height = selected metric; links = resolved imports.
- Module/language/search filtering updates city and metrics; charts provide module/language filters.
- Inspect file source previews, detected symbols, imports, and review flags.
- Overview, architecture, security, quality, activity, settings and JSON export.
- Public GitHub clone with up to 100 recent commits (requires Git and network).
- Local folder import. Sample project is bundled and analyzed from source, not randomly generated.
- GitHub Pages browser edition supports sample exploration, local folder analysis and limited public GitHub analysis without Python. The full local backend enables Python AST and Git history.

## Architecture
React + TypeScript + Three.js + ECharts + Zustand → FastAPI → bounded static analyzer.

```mermaid
flowchart LR
  L[Local folder] --> API[FastAPI]
  G[Public GitHub repository] --> API
  API --> A[Read-only static analysis]
  A --> M[Files, metrics, imports]
  M --> S[Shared Zustand state]
  S --> C[Three.js city]
  S --> E[ECharts reports]
  S --> I[File inspector]
  C --> S
  E --> S
```

See [architecture notes](docs/ARCHITECTURE.md) and [brand conventions](docs/BRAND.md). 
The MVP uses Python AST and lexical JS/TS import and branch matching, not Tree-sitter or Radon. Analysis stays in memory; no SQLite persistence yet. Source code is not executed. Security findings are heuristic review signals rather than confirmed vulnerabilities. The frontend is served by FastAPI, bound to localhost by default; do not expose this development service to an untrusted network.

## Development

    npm ci
    npm run build
    python -m pip install -r requirements.txt
    python -m uvicorn backend.server:app --host 127.0.0.1 --port 8000

Or run Vite with `npm run dev` while the backend runs on port 8000 for hot reload.

## Tests

    python -m pip install httpx
    python -m unittest discover -s tests -v
    npx tsc --noEmit

Optional browser smoke test: install Python Playwright, install Chromium, start the server, then run `python tests/browser_smoke.py`. Set `CHROME_PATH` when you have a separate Chromium binary.

## Limitations
- Source import capped at 1,200 supported files, 500 KB per file and 20 MB total; generated directories excluded.
- Python and JS/TS internal imports are best-effort; other languages have file size and review indicators only. Dynamic imports, aliases, runtime call graphs and complex module resolution can be incomplete.
- Complexity is a branch-count estimate, not a standardized cyclomatic complexity score.
- Git clone requires connectivity. Local-folder imports do not include Git history.
- Private repositories, SQLite persistence, full security scanning, desktop installer and hosted Python backend are future work.

## License

MIT — copyright © 2026 Abdelbarakh (Zellij Studio). See [LICENSE](LICENSE). Third-party libraries retain their own licenses; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).


## Preview releases

[Public pre-releases and source archives](https://github.com/Abdelbarakh/RepoCity/releases) · [Release notes](docs/RELEASE_PREVIEW.md). The animated screenshot preview, when published, is attached to the pre-release; the browser application remains available from the live demo link above.

## Engineering & contribution

[![Engineering quality](https://github.com/Abdelbarakh/RepoCity/actions/workflows/engineering-quality.yml/badge.svg)](https://github.com/Abdelbarakh/RepoCity/actions/workflows/engineering-quality.yml)

[Architecture](docs/ARCHITECTURE.md) · [Engineering checks](docs/ENGINEERING.md) · [Roadmap](ROADMAP.md) · [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

The workflow badge reflects actual check status; coverage and audit reports are available in individual runs. This remains a research preview.


## Portfolio review

[Portfolio case study](https://abdelbarakh.github.io/case-studies/repocity/) · [QA snapshot and limitations](docs/CASE_STUDY.md#portfolio-qa-snapshot--29-december-2026) · [Current CI and deployments](https://github.com/Abdelbarakh/RepoCity/actions)
