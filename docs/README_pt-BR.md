<p align="center"><img src="../assets/logo.png" width="112" alt="RepoCity"></p>

# RepoCity

[English](../README.md) · [العربية](README_ar.md) · [Deutsch](README_de.md) · [Français](README_fr.md) · [हिन्दी](README_hi.md) · [Español](README_es.md) · **Português (Brasil)** · [简体中文](README_zh-CN.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md)

## Visão geral

RepoCity representa código-fonte como uma cidade 3D interativa: distritos são módulos, edifícios são arquivos e conexões são imports detectados. Filtros e gráficos apoiam a análise. A edição web usa estimativas léxicas limitadas; o backend local acrescenta AST Python e histórico Git. Não executa código; sinais de segurança são heurísticos.

**TypeScript · React · Three.js · Python · FastAPI**

![RepoCity — Visão geral do projeto](../assets/screenshots/desktop-dark.png)

## Introdução e demonstração

- [Abrir demonstração web](https://abdelbarakh.github.io/RepoCity/)
- [Documentação técnica completa](../README.md)

**Node.js 22+ · Python 3.11+ · Windows PowerShell**

Na raiz do repositório:

```powershell
npm ci
npm run build
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn backend.server:app --host 127.0.0.1 --port 8000
```


## Licença

[MIT](../LICENSE)

---

Esta introdução localizada complementa a documentação completa em inglês, que é a referência para instalação, arquitetura, testes, limites de segurança e atualizações.

[Documentação em inglês](../README.md)
