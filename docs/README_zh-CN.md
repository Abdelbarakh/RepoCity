<p align="center"><img src="../assets/logo.png" width="112" alt="RepoCity"></p>

# RepoCity

[English](../README.md) · [العربية](README_ar.md) · [Deutsch](README_de.md) · [Français](README_fr.md) · [हिन्दी](README_hi.md) · [Español](README_es.md) · [Português (Brasil)](README_pt-BR.md) · **简体中文** · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md)

## 项目简介

RepoCity 将源代码表示为交互式 3D 城市：街区对应模块，建筑对应文件，连线对应检测到的导入。筛选器和图表辅助分析。网页版采用有限的词法估算；本地后端支持 Python AST 和 Git 历史。不执行源代码，安全信号为启发式提示。

**TypeScript · React · Three.js · Python · FastAPI**

![RepoCity — 项目介绍](../assets/screenshots/desktop-dark.png)

## 快速体验

- [打开网页版演示](https://abdelbarakh.github.io/RepoCity/)
- [完整技术文档](../README.md)

**Node.js 22+ · Python 3.11+ · Windows PowerShell**

在仓库根目录中：

```powershell
npm ci
npm run build
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn backend.server:app --host 127.0.0.1 --port 8000
```


## 许可证

[MIT](../LICENSE)

---

本地化简介是英文完整文档的补充。安装步骤、架构、测试、安全限制及最新更改以英文 README 为准。

[英文文档](../README.md)
