"""Bounded, read-only static analysis. No source code is executed."""
from __future__ import annotations
import ast, re, posixpath
from collections import Counter
from pathlib import PurePosixPath
LANGS={'.py':'Python','.js':'JavaScript','.jsx':'JavaScript','.ts':'TypeScript','.tsx':'TypeScript','.java':'Java','.cs':'C#','.go':'Go','.rs':'Rust','.c':'C','.cpp':'C++','.h':'C/C++','.rb':'Ruby','.php':'PHP','.sh':'Shell','.sql':'SQL','.css':'CSS','.html':'HTML'}
SKIP={'.git','node_modules','dist','build','vendor','__pycache__','.venv','venv','.next','coverage'}
MAX_FILES=1200
MAX_BYTES=20_000_000
def eligible(path):
    p=PurePosixPath(path)
    return not p.is_absolute() and '..' not in p.parts and not any(x in SKIP or x.startswith('.') for x in p.parts) and p.suffix.lower() in LANGS
def module(path):
    p=PurePosixPath(path).parts
    return p[1] if len(p)>2 and p[0] in ('src','lib','app') else p[0] if len(p)>1 else 'root'
def inspect_file(path, source):
    lang=LANGS[PurePosixPath(path).suffix.lower()]
    findings=[]; imports=[]; functions=[]; complexity=None; method='Unavailable'
    if lang=='Python':
        try:
            tree=ast.parse(source)
            method='AST branch count (estimate)'
            complexity=1+sum(isinstance(n,(ast.If,ast.For,ast.AsyncFor,ast.While,ast.ExceptHandler,ast.IfExp,ast.comprehension,ast.Match)) for n in ast.walk(tree))+sum(max(0,len(n.values)-1) for n in ast.walk(tree) if isinstance(n,ast.BoolOp))
            for n in ast.walk(tree):
                if isinstance(n,ast.Import):
                    imports.extend(a.name for a in n.names)
                elif isinstance(n,ast.ImportFrom):
                    prefix='.'*n.level+(n.module or '')
                    imports.extend(prefix+('.' if n.module else '')+a.name for a in n.names)
                    if n.module: imports.append(prefix)
                elif isinstance(n,(ast.FunctionDef,ast.AsyncFunctionDef,ast.ClassDef)):
                    functions.append({'name':n.name,'line':n.lineno,'kind':'class' if isinstance(n,ast.ClassDef) else 'function'})
        except SyntaxError:
            method='Python parse failed'
    elif lang in ('JavaScript','TypeScript'):
        method='Lexical branch count (estimate)'
        complexity=1+len(re.findall(r'\b(?:if|for|while|catch|case)\b|&&|\|\|',source))
        imports=re.findall(r'''(?:\bfrom\s*|\bimport\s*|\brequire\s*\(\s*|\bimport\s*\(\s*)["']([^"']+)["']''',source)
        functions=[{'name':m.group(1),'line':source.count('\n',0,m.start())+1,'kind':'function'} for m in re.finditer(r'\bfunction\s+(\w+)',source)]
    for i,line in enumerate(source.splitlines(),1):
        if line.lstrip().startswith(('#','//','*')): continue
        if re.search(r'\b(?:eval|exec)\s*\(',line): findings.append({'line':i,'rule':'Dynamic execution','severity':'review'})
        if re.search(r'\bshell\s*=\s*True\b',line): findings.append({'line':i,'rule':'Shell invocation','severity':'review'})
        if re.search(r'''(?i)\b(?:password|api_key|secret|token)\s*[:=]\s*["'][^"']{8,}["']''',line): findings.append({'line':i,'rule':'Possible embedded credential','severity':'review'})
    return {'id':path,'path':path,'name':PurePosixPath(path).name,'module':module(path),'language':lang,'loc':len(source.splitlines()),'nonblank':sum(bool(x.strip()) for x in source.splitlines()),'complexity':complexity,'method':method,'imports':list(dict.fromkeys(imports)),'functions':functions,'findings':findings,'preview':'\n'.join(source.splitlines()[:160])}
def resolve(file, imp, paths):
    parent=posixpath.dirname(file['path'])
    bases=[]
    if file['language']=='Python':
        if imp.startswith('.'):
            dots=len(imp)-len(imp.lstrip('.'))
            root=parent
            for _ in range(dots-1): root=posixpath.dirname(root)
            bases=[posixpath.join(root,imp[dots:].replace('.','/'))]
        else:
            b=imp.replace('.','/'); bases=[b,'src/'+b,'app/'+b]
        suffix=['.py','/__init__.py']
    elif imp.startswith('.'):
        bases=[posixpath.normpath(posixpath.join(parent,imp))]
        suffix=['','.ts','.tsx','.js','.jsx','/index.ts','/index.js','/index.tsx']
    else: return None
    for b in bases:
        for s in suffix:
            p=posixpath.normpath(b+s)
            if p in paths and p!=file['path']: return p
    return None
def analyze(entries,name='Local repository',activity=None):
    seen=set(); files=[]; total=0; skipped=0
    for item in entries:
        path=item['path'].replace('\\','/'); source=item['text']
        if not eligible(path) or path in seen: continue
        size=len(source.encode('utf-8'))
        if size>500_000 or total+size>MAX_BYTES or len(files)>=MAX_FILES: skipped+=1; continue
        total+=size; seen.add(path); files.append(inspect_file(path,source))
    files.sort(key=lambda f:f['path'])
    paths={f['path'] for f in files}
    edges=sorted({(f['id'],target) for f in files for imp in f['imports'] if (target:=resolve(f,imp,paths))})
    links=[{'source':a,'target':b} for a,b in edges]
    return {'name':name,'files':files,'edges':links,'activity':activity or [],'skipped':skipped,'limits':{'files':MAX_FILES,'bytes':MAX_BYTES},'analysis':'Python AST; JavaScript/TypeScript lexical estimates; local import matching; review-only security heuristics'}
