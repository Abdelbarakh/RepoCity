<p align="center"><img src="../assets/logo.png" width="112" alt="RepoCity"></p>

# RepoCity

[English](../README.md) · [العربية](README_ar.md) · [Deutsch](README_de.md) · [Français](README_fr.md) · [हिन्दी](README_hi.md) · [Español](README_es.md) · [Português (Brasil)](README_pt-BR.md) · [简体中文](README_zh-CN.md) · [日本語](README_ja.md) · **한국어** · [Türkçe](README_tr.md)

## 개요

RepoCity는 소스 코드를 상호작용 가능한 3D 도시로 보여 줍니다. 구역은 모듈, 건물은 파일, 연결은 탐지된 임포트입니다. 필터와 차트를 사용합니다. 웹 버전은 제한된 어휘적 추정을 사용하고 로컬 백엔드는 Python AST와 Git 기록을 추가합니다. 코드를 실행하지 않으며 보안 신호는 휴리스틱입니다.

**TypeScript · React · Three.js · Python · FastAPI**

![RepoCity — 프로젝트 소개](../assets/screenshots/desktop-dark.png)

## 실행 및 데모

- [브라우저 데모 열기](https://abdelbarakh.github.io/RepoCity/)
- [전체 기술 문서](../README.md)

**Node.js 22+ · Python 3.11+ · Windows PowerShell**

저장소 루트 디렉터리에서 실행하세요:

```powershell
npm ci
npm run build
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn backend.server:app --host 127.0.0.1 --port 8000
```


## 라이선스

[MIT](../LICENSE)

---

이 현지화 소개는 영문 전체 문서를 보완합니다. 설치, 아키텍처, 테스트, 보안 제한 및 최신 변경 사항은 영문 README를 기준으로 확인하세요.

[영문 문서](../README.md)
