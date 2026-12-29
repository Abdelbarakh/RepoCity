# Security policy

RepoCity is an experimental local-first code analyzer, not a certified vulnerability scanner. Do not execute or import untrusted repositories without authorization. The local backend should remain bound to loopback; browser mode runs bounded analysis locally. Avoid exposing the unauthenticated backend to the internet. Public information pages use optional analytics; no active analytics tag runs in the interactive workbench. See [architecture and data boundaries](docs/ARCHITECTURE.md).

Do not disclose secrets or exploit details in public issues. Use private vulnerability reporting if available in the repository Security tab; otherwise ask the maintainer to establish a private channel without including sensitive details.
