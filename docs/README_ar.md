<p align="center"><img src="../assets/logo.png" width="112" alt="RepoCity"></p>

# RepoCity

[English](../README.md) · **العربية** · [Deutsch](README_de.md) · [Français](README_fr.md) · [हिन्दी](README_hi.md) · [Español](README_es.md) · [Português (Brasil)](README_pt-BR.md) · [简体中文](README_zh-CN.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md)

## نظرة عامة

<p dir="rtl">يمثل RepoCity الشفرة المصدرية كمدينة ثلاثية الأبعاد تفاعلية: الأحياء للوحدات والمباني للملفات والروابط للاستيرادات المكتشفة. تساعد المرشحات والرسوم في التحليل. نسخة المتصفح تستخدم تقديرات نصية محدودة، بينما يدعم الخادم المحلي AST لبايثون وسجل Git. لا ينفذ الشفرة ومؤشرات الأمان تقريبية.</p>

**TypeScript · React · Three.js · Python · FastAPI**

![RepoCity — عرض المشروع](../assets/screenshots/desktop-dark.png)

## التشغيل والتجربة

- [فتح النسخة التفاعلية](https://abdelbarakh.github.io/RepoCity/)
- [التوثيق التقني الكامل](../README.md)

**Node.js 22+ · Python 3.11+ · Windows PowerShell**

من المجلد الرئيسي للمستودع:

```powershell
npm ci
npm run build
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn backend.server:app --host 127.0.0.1 --port 8000
```


## الترخيص

[MIT](../LICENSE)

---

هذه مقدمة مترجمة تكمل التوثيق الإنجليزي الكامل، وهو المرجع المعتمد للتثبيت والبنية والاختبارات وحدود الأمان والتحديثات.

[التوثيق بالإنجليزية](../README.md)
