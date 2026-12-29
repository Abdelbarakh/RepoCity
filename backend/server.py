from pathlib import Path
import os, re, tempfile, subprocess
from collections import Counter
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from backend.analyzer import analyze, eligible, SKIP, MAX_FILES, MAX_BYTES
ROOT=Path(__file__).resolve().parents[1]
app=FastAPI(title='RepoCity',version='0.1.0')
class Entry(BaseModel):
    path:str
    text:str
class Import(BaseModel):
    name:str='Local repository'
    files:list[Entry]
class GitImport(BaseModel):
    url:str
def scan(root):
    data=[]; total=0
    for base,dirs,files in os.walk(root,followlinks=False):
        dirs[:]=sorted(d for d in dirs if d not in SKIP and not d.startswith('.') and not (Path(base)/d).is_symlink())
        for name in sorted(files):
            p=Path(base)/name
            rel=p.relative_to(root).as_posix()
            if p.is_symlink() or not eligible(rel): continue
            try:
                size=p.stat().st_size
                if size>500_000 or total+size>MAX_BYTES or len(data)>=MAX_FILES: continue
                text=p.read_text(encoding='utf-8')
                total+=size; data.append({'path':rel,'text':text})
            except (OSError,UnicodeError): continue
    return data
@app.get('/api/demo')
def demo():
    return analyze(scan(ROOT/'demo'/'shop'),'sample-commerce')
@app.post('/api/analyze')
def local(data:Import):
    if len(data.files)>2500 or sum(len(f.text.encode('utf-8')) for f in data.files)>MAX_BYTES:
        raise HTTPException(413,'Import exceeds the 20 MB or 2,500-entry limit.')
    return analyze([f.model_dump() for f in data.files],data.name[:150])
@app.post('/api/github')
def github(data:GitImport):
    match=re.fullmatch(r'https://github\.com/([A-Za-z0-9_.-]+)/([A-Za-z0-9_.-]+?)(?:\.git)?/?',data.url.strip())
    if not match or any(x in ('.','..') for x in match.groups()): raise HTTPException(400,'Enter a public GitHub repository URL.')
    name='/'.join(match.groups())
    env={**os.environ,'GIT_TERMINAL_PROMPT':'0','GIT_CONFIG_NOSYSTEM':'1','GIT_CONFIG_GLOBAL':os.devnull}
    with tempfile.TemporaryDirectory() as temp:
        dest=Path(temp)/'repo'
        try:
            subprocess.run(['git','-c','core.hooksPath='+os.devnull,'-c','protocol.file.allow=never','clone','--depth','100','--single-branch','--no-tags','--','https://github.com/'+name+'.git',str(dest)],check=True,timeout=75,capture_output=True,env=env)
            dates=subprocess.check_output(['git','-C',str(dest),'log','--format=%cs','-100'],timeout=10,env=env,text=True).splitlines()
            counts=Counter(dates); activity=[{'date':d,'count':counts[d]} for d in sorted(counts)]
            return analyze(scan(dest),name,activity)
        except (OSError,subprocess.SubprocessError): raise HTTPException(502,'GitHub clone failed or timed out. Use a public repository or import a local folder.')
if (ROOT/'dist').is_dir():
    app.mount('/',StaticFiles(directory=ROOT/'dist',html=True),name='frontend')
