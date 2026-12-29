import type {FileNode,Model} from './types';
type Entry={path:string;text:string};
const languageMap:Record<string,string>={py:'Python',js:'JavaScript',jsx:'JavaScript',ts:'TypeScript',tsx:'TypeScript',java:'Java',cs:'C#',go:'Go',rs:'Rust',c:'C',cpp:'C++',h:'C/C++',rb:'Ruby',php:'PHP',sh:'Shell',sql:'SQL',css:'CSS',html:'HTML'};
const excluded=new Set(['node_modules','dist','build','vendor','__pycache__','venv','coverage']);
export function eligible(path:string){return !path.startsWith('/') && path.split('/').every(p=>p&&p!=='..'&&!p.startsWith('.')&&!excluded.has(p)) && !!languageMap[path.split('.').pop()!.toLowerCase()];}
const normalize=(p:string)=>{const a:string[]=[];for(const x of p.split('/')){if(!x||x==='.')continue;if(x==='..'){if(!a.length)return '';a.pop();}else a.push(x);}return a.join('/');};
function resolve(f:FileNode,imp:string,paths:Set<string>){
 const folder=f.path.split('/').slice(0,-1).join('/');
 let bases:string[]=[],suffix:string[]=[];
 if(f.language==='Python'){
  if(imp.startsWith('.')){const dots=imp.match(/^\.+/)![0].length;const root=folder.split('/').filter(Boolean).slice(0,Math.max(0,folder.split('/').filter(Boolean).length-dots+1)).join('/');bases=[root+'/'+imp.slice(dots).replaceAll('.','/')];}
  else {const b=imp.replaceAll('.','/');bases=[b,'src/'+b,'app/'+b];}
  suffix=['.py','/__init__.py'];
 }else if(imp.startsWith('.')){bases=[folder+'/'+imp];suffix=['','.ts','.tsx','.js','.jsx','/index.ts','/index.tsx','/index.js'];}
 for(const b of bases)for(const ext of suffix){const p=normalize(b+ext);if(paths.has(p)&&p!==f.id)return p;}
}
export function analyzeBrowser(entries:Entry[],name:string,omitted=0):Model{
 const files:FileNode[]=[];let total=0,skipped=omitted;const seen=new Set<string>();
 for(const e of entries){const path=e.path.replaceAll('\\','/');if(!eligible(path)||seen.has(path))continue;const bytes=new TextEncoder().encode(e.text).length;if(bytes>500_000||total+bytes>20_000_000||files.length>=1200){skipped++;continue;}total+=bytes;seen.add(path);
 const src=e.text;const lines=src?src.replace(/\r\n/g,'\n').replace(/\n$/,'').split('\n'):[];const language=languageMap[path.split('.').pop()!.toLowerCase()];const parts=path.split('/');const module=parts.length>2&&['src','lib','app'].includes(parts[0])?parts[1]:parts.length>1?parts[0]:'root';
 const imports:string[]=[];const functions:FileNode['functions']=[];const findings:FileNode['findings']=[];let complexity:number|null=null;const lexical=['Python','JavaScript','TypeScript'].includes(language);
 if(lexical)complexity=1;
 for(const [i,line] of lines.entries()){const trimmed=line.trim();if(trimmed.startsWith('#')||trimmed.startsWith('//')||trimmed.startsWith('*'))continue;
 if(language==='Python'){
  const from=line.match(/^\s*from\s+([.\w]+)\s+import\s+(.+)/);if(from){imports.push(from[1]);for(const item of from[2].split(',')){const symbol=item.trim().match(/^\w+/)?.[0];if(symbol)imports.push(from[1]+(from[1].endsWith('.')?'':'.')+symbol);}}
  const direct=line.match(/^\s*import\s+(.+)/);if(direct)for(const item of direct[1].split(',')){const mod=item.trim().match(/^[\w.]+/)?.[0];if(mod)imports.push(mod);}
  const sym=line.match(/^\s*(?:async\s+)?(def|class)\s+(\w+)/);if(sym)functions.push({name:sym[2],kind:sym[1]==='class'?'class':'function',line:i+1});
  complexity!+= (line.match(/\b(?:if|elif|for|while|except|case|and|or)\b/g)||[]).length;
 }else if(lexical){
  for(const m of line.matchAll(/(?:\bfrom\s*|\bimport\s*|\brequire\s*\(\s*|\bimport\s*\(\s*)["']([^"']+)["']/g))imports.push(m[1]);
  const m=line.match(/\bfunction\s+(\w+)/);if(m)functions.push({name:m[1],kind:'function',line:i+1});
  complexity!+=(line.match(/\b(?:if|for|while|catch|case)\b|&&|\|\|/g)||[]).length;
 }
 for(const [pattern,rule] of [[/\b(?:eval|exec)\s*\(/,'Dynamic execution'],[/\bshell\s*=\s*True\b/,'Shell invocation'],[/\b(?:password|api_key|secret|token)\s*[:=]\s*["'][^"']{8,}["']/i,'Possible embedded credential']] as const)if(pattern.test(line))findings.push({line:i+1,rule,severity:'review'});
 }
 files.push({id:path,path,name:parts.at(-1)!,module,language,loc:lines.length,nonblank:lines.filter(x=>x.trim()).length,complexity,method:lexical?'Browser lexical branch estimate':'Unavailable',imports:[...new Set(imports)],functions,findings,preview:lines.slice(0,160).join('\n')});
 }
 files.sort((a,b)=>a.path.localeCompare(b.path));const ids=new Set(files.map(x=>x.id));const edges:Model['edges']=[];const unique=new Set<string>();for(const f of files)for(const imp of f.imports){const target=resolve(f,imp,ids);if(target){const key=f.id+'\0'+target;if(!unique.has(key)){unique.add(key);edges.push({source:f.id,target});}}}
 return {name,files,edges,activity:[],skipped,analysis:'Browser-only lexical analysis for Python/JS/TS; local imports are best-effort; security signals are review-only. Git history unavailable.',limits:{files:1200,bytes:20_000_000}};
}
export async function analyzePublicGitHub(url:string):Promise<Model>{
 const m=url.trim().match(/^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?\/?$/);
 if(!m||m.slice(1).some(x=>x==='.'||x==='..'))throw Error('Enter a public GitHub repository URL.');
 const repo=m[1]+'/'+m[2];
 async function json(path:string){const r=await fetch('https://api.github.com/repos/'+repo+path,{headers:{Accept:'application/vnd.github+json'},credentials:'omit',signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('GitHub API unavailable or rate limited. Try a local folder instead.');return r.json();}
 const meta=await json('');const branch=meta.default_branch;const tree=await json('/git/trees/'+encodeURIComponent(branch)+'?recursive=1');
 const candidates=(tree.tree as {path:string;type:string;size?:number}[]).filter(f=>f.type==='blob'&&eligible(f.path)&&(f.size??0)<=500000);
 let size=0;const selected=candidates.filter(f=>{if(size+(f.size??0)>19_000_000)return false;size+=f.size??0;return true;}).slice(0,200);
 if(!selected.length)throw Error('No supported source files found.');
 const entries:Entry[]=[];let cursor=0;
 await Promise.all(Array.from({length:Math.min(8,selected.length)},async()=>{while(cursor<selected.length){const f=selected[cursor++];try{const r=await fetch('https://raw.githubusercontent.com/'+repo+'/'+encodeURIComponent(branch)+'/'+f.path.split('/').map(encodeURIComponent).join('/'),{credentials:'omit',signal:AbortSignal.timeout(15000)});if(r.ok)entries.push({path:f.path,text:await r.text()});}catch{/* report skipped */}}}));
 if(!entries.length)throw Error('Could not read repository files. Try a local folder instead.');
 return analyzeBrowser(entries,repo,candidates.length-entries.length+(tree.truncated?1:0));
}
