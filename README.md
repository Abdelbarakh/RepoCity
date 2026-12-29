<p align="center"><img src="assets/logo.png" width="160" alt="RepoCity — geometric city mosaic logo"></p>
<h1 align="center">RepoCity</h1>
<p align="center"><strong>Map your code. Understand your architecture.</strong></p>
<p align="center">A Zellij Studio project by <a href="https://github.com/Abdelbarakh">Abdelbarakh</a> · v0.1.0</p>
<p align="center"><a href="#quick-start-windows">Run locally</a> · <a href="#features">Features</a> · <a href="#architecture">Architecture</a> · <a href="#limitations">Limitations</a></p>

A local-first software intelligence workbench. Explore a codebase as a 3D city, filter its metrics, and inspect local import relationships. Original Swiss Minimal design.

![RepoCity desktop — actual application](assets/screenshots/desktop.png)

[Mobile layout](assets/screenshots/mobile.png)

## Zellij Studio

Part of a growing family of independent engineering tools. The shared identity pairs understated, functional interfaces with Moroccan-inspired geometric mosaic marks. See also [ZellijProcess](https://github.com/Abdelbarakh/ZellijProcess).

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
- Orbit, zoom, reset and pick individual buildings in a genuine Three.js scene.
- District = module; building = source file; height = selected metric; links = resolved imports.
- Module/language/search filtering updates city and metrics; charts provide module/language filters.
- Inspect file source previews, detected symbols, imports, and review flags.
- Overview, architecture, security, quality, activity, settings and JSON export.
- Public GitHub clone with up to 100 recent commits (requires Git and network).
- Local folder import. Sample project is bundled and analyzed from source, not randomly generated.
- Static sample demo can be served from `dist/`; imports require the local Python backend.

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
- Private repositories, SQLite persistence, full security scanning, desktop installer and public deployment are future work.
- No repository license has been selected yet.
