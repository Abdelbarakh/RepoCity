# Architecture and data boundaries

RepoCity is a modular monolith with a React/TypeScript frontend and a local FastAPI backend. Three.js renders source files as buildings, ECharts renders metrics, and Zustand synchronizes selection and filters. The backend parses bounded text inputs without executing source code. Python uses AST; JS/TS uses lexical imports and branch estimates.

Local folder files are sent only to the loopback backend. Public GitHub imports clone a validated HTTPS repository URL into a temporary directory, read eligible source, and discard the clone after analysis. The GitHub host needs to be reachable from the local machine. The JSON export contains filtered metadata and edges, not source previews. Findings are heuristic review signals, not certified vulnerability results.

Limitations: 1,200 files, 500 KB per file, 20 MB overall source text, no database persistence or private GitHub credentials. Import results are stored in frontend memory. Do not expose the un-authenticated development server to the Internet. Future stages: parser coverage, persisted snapshots, stronger scanners and runtime trace ingestion.

## Data flow

```mermaid
flowchart LR
  A[Browser input] --> B[React state]
  B --> C[Local analyzer or browser analyzer]
  C --> D[Metrics and import graph]
  D --> E[Three.js and ECharts views]
```
