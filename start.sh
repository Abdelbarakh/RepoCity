#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
echo "RepoCity: http://127.0.0.1:8000"
exec .venv/bin/python -m uvicorn backend.server:app --host 127.0.0.1 --port 8000
