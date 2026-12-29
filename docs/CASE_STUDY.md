# RepoCity — engineering case study

**Explore unfamiliar source trees as an interactive architecture map.**

[Portfolio case study](https://abdelbarakh.github.io/case-studies/repocity/) · [Browser edition](https://abdelbarakh.github.io/RepoCity/) · [Source at reviewed revision](https://github.com/Abdelbarakh/RepoCity/tree/86988494d17829be1d9b496041cf2952150a2618)

## Problem and requirements

When onboarding to a codebase or reviewing a modularization effort, a directory tree alone makes it difficult to see file size, internal imports and review hotspots. The use case is exploratory code comprehension, not proof of maintainability improvement.

Accept bounded local source and public GitHub repositories, never execute analyzed source, render file/module relationships, synchronize visual filters and allow investigation of individual files.

## Proposed solution and scope

A React dashboard maps modules to districts and files to Three.js buildings, with ECharts and a synchronized inspector. A local FastAPI analyzer and a separate browser analyzer serve different trust and capability boundaries.

Browser edition supports bundled example, local folder and limited public GitHub API analysis (up to 200 files); lexical estimates, no Git history. Full local backend uses Python AST and can clone public GitHub repositories and inspect up to 100 recent commits.

## My contribution — evidence and boundaries

The public repository is maintained under the Abdelbarakh account; reviewed commit history contains commits attributed to that account. The implementation and engineering records linked here are the verifiable portfolio contribution. The exact division of human-written, AI-assisted or other work is not independently established; no claim of sole authorship or enterprise deployment is made. [Commit history](https://github.com/Abdelbarakh/RepoCity/commits/main) · [Reviewed source](https://github.com/Abdelbarakh/RepoCity/tree/86988494d17829be1d9b496041cf2952150a2618).

## Architecture

**Stack:** TypeScript · React · Three.js · ECharts · Zustand · Python · FastAPI.

```mermaid
flowchart LR
 A[Local folder or public GitHub] --> B[Browser analyzer or local FastAPI]
 B --> C[Bounded static analysis]
 C --> D[Files metrics imports]
 D --> E[Zustand state]
 E --> F[Three.js city]
 E --> G[ECharts and file inspector]
```

[Detailed architecture](ARCHITECTURE.md)

## Key engineering decisions and alternatives

- Local-first bounded parsing rather than executing repositories or requiring a cloud database.
- Python AST for Python and lightweight lexical matching for JS/TS rather than a comprehensive language parser.
- Shared state synchronizes graph, charts and inspection instead of independent filters.

These are observable design tradeoffs from the implementation and documentation, not a reconstruction of undocumented historical decision meetings.

## Implementation and technical challenges

`backend/analyzer.py` extracts symbols/imports and estimates branch counts; `backend/server.py` validates public HTTPS imports, scans temporary clones and exposes local endpoints. `frontend/browserAnalyzer.ts` implements the bounded browser alternative; `frontend/store.ts` and `City.tsx` synchronize visualization.

- Interactive 3D city, selection, module/language/search filtering
- Static import graph, source previews and heuristic review flags
- Local folder, public GitHub import and filtered JSON metadata export

## Results and reproducibility

Recorded CI and Engineering quality passed; 3 Python tests, 113/133 backend lines covered (84.96%). No browser TypeScript coverage or measured comprehension improvement; the planned usability experiment is not a result.

Evidence: [Engineering workflow run](https://github.com/Abdelbarakh/RepoCity/actions/runs/52432960417) · [Application CI run](https://github.com/Abdelbarakh/RepoCity/actions/runs/52432960439) · [Engineering details](ENGINEERING.md). These are scoped recorded results, not customer or production outcomes. A passing test does not prove security or complete application coverage. No claimed adoption, revenue or time savings.

To reproduce, clone the repository, use the reviewed revision above and execute from its root in an isolated environment. No private credentials or external sends are required for these checks.

```bash
npm ci
npm run build
python -m pip install -r requirements.txt httpx
python -m unittest discover -s tests -v
python -m uvicorn backend.server:app --host 127.0.0.1 --port 8000
```

Use synthetic examples and non-confidential input. Optional network-dependent functionality is outside offline test guarantees.

## Known limitations and security considerations

Local backend caps 1,200 files, 500 KB per file and 20 MB overall. Import resolution and review flags are heuristic; not a vulnerability scanner or runtime call graph. Local server has no authentication; bind to loopback only.

[Security policy](../SECURITY.md) · [Engineering checks](ENGINEERING.md)

## Future improvements

Broader parser and alias support, larger regression fixtures, snapshots, a stronger scanner and controlled comprehension comparison. These are proposed improvements, not shipped capabilities.

## Application evidence

![Existing application capture from project repository; synthetic/demo data](../assets/screenshots/desktop-dark.png)

Existing application capture from the repository. It may show the full local edition rather than the separate browser implementation; it is not production evidence.


## Portfolio QA snapshot — 29 December 2026

Reviewed commit [`eee5e126c7bc`](https://github.com/Abdelbarakh/RepoCity/commit/eee5e126c7bc50bbfdb181dda9ba99b0995f5dfd). These are observed workflow outcomes for that commit, not a guarantee of current or production reliability.

- [Deploy RepoCity to Pages](https://github.com/Abdelbarakh/RepoCity/actions/runs/52546106537): **success**.
- [CI](https://github.com/Abdelbarakh/RepoCity/actions/runs/52546106322): **success**.
- [Engineering quality](https://github.com/Abdelbarakh/RepoCity/actions/runs/52546106428): **success**.

Successful CI is evidence of the exercises actually covered by those jobs, not proof of production readiness.

[Portfolio case study](https://abdelbarakh.github.io/case-studies/repocity/) · [Engineering checks](ENGINEERING.md) · [Current Actions](https://github.com/Abdelbarakh/RepoCity/actions)
