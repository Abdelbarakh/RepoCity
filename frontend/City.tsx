import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import type {FileNode,Model,Metric} from './types';
const base=new THREE.Color('#aeb6bc'), blue=new THREE.Color('#426e91'), related=new THREE.Color('#829bae'), faded=new THREE.Color('#e0e3e5');
export default function City({model,selected,module,visible,metric,onSelect,onModule,edges,dark=false}:{model:Model,selected:string|null,module:string,visible:Set<string>,metric:Metric,onSelect:(id:string)=>void,onModule:(m:string)=>void,edges:boolean,dark?:boolean}){
 const mount=useRef<HTMLDivElement>(null), labels=useRef<HTMLDivElement>(null), sceneState=useRef<any>(null), callbacks=useRef({onSelect,onModule}),[error,setError]=useState(false);
 callbacks.current={onSelect,onModule};
 useEffect(()=>{
  const el=mount.current;if(!el)return;
  let renderer:THREE.WebGLRenderer;
  try {renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});}catch {setError(true);return;}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.setClearColor('#f8f8f6');renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  el.prepend(renderer.domElement);
  const scene=new THREE.Scene(),cam=new THREE.OrthographicCamera(-12,12,8,-8,0.1,1200);cam.position.set(17,21,24);
  const controls=new OrbitControls(cam,renderer.domElement);controls.enableDamping=true;controls.maxPolarAngle=Math.PI/2.1;controls.minPolarAngle=.12;controls.enablePan=true;controls.target.set(0,0,0);
  scene.add(new THREE.AmbientLight(0xffffff,2.1));const sun=new THREE.DirectionalLight(0xffffff,2.1);sun.position.set(-20,40,18);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-60;sun.shadow.camera.right=60;sun.shadow.camera.top=60;sun.shadow.camera.bottom=-60;sun.shadow.bias=-.0002;scene.add(sun);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(2000,2000),new THREE.MeshStandardMaterial({color:'#f8f8f6',roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.09;ground.receiveShadow=true;scene.add(ground);
  const groups=new Map<string,FileNode[]>();for(const f of model.files){if(!groups.has(f.module))groups.set(f.module,[]);groups.get(f.module)!.push(f);}
  const rows=[...groups.entries()];const cols=Math.max(1,Math.ceil(Math.sqrt(rows.length))); const biggest=Math.max(1,...rows.map(([,a])=>Math.ceil(Math.sqrt(a.length))));
  const spacing=Math.max(5.8,biggest*1.35+2.5), w=cols*spacing, d=Math.ceil(rows.length/cols)*spacing;
  const meshes=new Map<string,THREE.Mesh>(),positions=new Map<string,THREE.Vector3>(),tagPositions:any[]=[];
  const maxLoc=Math.max(1,...model.files.map(f=>f.loc));
  rows.forEach(([name,files],i)=>{
    const x=(i%cols-(cols-1)/2)*spacing,z=(Math.floor(i/cols)-(Math.ceil(rows.length/cols)-1)/2)*spacing;
    const c=Math.ceil(Math.sqrt(files.length)),r=Math.ceil(files.length/c);
    const plate=new THREE.Mesh(new THREE.BoxGeometry(c*1.23+.6,.22,r*1.23+.7),new THREE.MeshStandardMaterial({color:'#e4e6e5',roughness:.9}));plate.position.set(x,.04,z);plate.receiveShadow=true;plate.castShadow=true;scene.add(plate);plate.userData.module=name;
    const label=document.createElement('button');label.className='district';label.textContent=name;label.onclick=()=>callbacks.current.onModule(name);labels.current?.appendChild(label);tagPositions.push({el:label,point:new THREE.Vector3(x,.26,z+r*.62+.48)});
    files.forEach((f,j)=>{
      const h=.40+Math.sqrt(f.loc/maxLoc)*2.65;
      const mesh=new THREE.Mesh(new THREE.BoxGeometry(.78,h,.78),new THREE.MeshStandardMaterial({color:base,roughness:.82}));
      mesh.position.set(x+(j%c-(c-1)/2)*1.23,.15+h/2,z+(Math.floor(j/c)-(r-1)/2)*1.23);mesh.castShadow=true;mesh.receiveShadow=true;mesh.userData.id=f.id;mesh.userData.baseHeight=h;scene.add(mesh);meshes.set(f.id,mesh);positions.set(f.id,mesh.position.clone());
      const wire=new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry),new THREE.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:.43}));mesh.add(wire);
    });
  });
  const lines:any[]=[];model.edges.slice(0,6000).forEach(e=>{
    const a=positions.get(e.source),b=positions.get(e.target);if(!a||!b)return;
    const p0=new THREE.Vector3(a.x,.24,a.z),p1=new THREE.Vector3(b.x,.24,b.z),mid=p0.clone().lerp(p1,.5);mid.y=Math.min(3, .7+p0.distanceTo(p1)*.12);
    const curve=new THREE.QuadraticBezierCurve3(p0,mid,p1);const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(20)),new THREE.LineBasicMaterial({color:'#7298b7',transparent:true,opacity:.35}));scene.add(line);lines.push({line,...e});
  });
  const size=Math.max(w,d,6);const defaultPosition=new THREE.Vector3(size*.85,size*1.05,size*1.1);cam.position.copy(defaultPosition);controls.target.set(0,1.15,0);controls.update();
  let viewSize=size*.80;const resize=()=>{const ww=Math.max(1,el.clientWidth),hh=Math.max(1,el.clientHeight);renderer.setSize(ww,hh);const aspect=ww/hh;cam.left=-viewSize*aspect/2;cam.right=viewSize*aspect/2;cam.top=viewSize/2;cam.bottom=-viewSize/2;if(aspect<1.6){const width=Math.max(viewSize*aspect,size*1.12);cam.left=-width/2;cam.right=width/2;cam.top=width/aspect/2;cam.bottom=-width/aspect/2;}cam.updateProjectionMatrix();};
  const observer=new ResizeObserver(resize);observer.observe(el);resize();
  const ray=new THREE.Raycaster(), pointer=new THREE.Vector2();let down=[0,0];
  const start=(e:PointerEvent)=>{down=[e.clientX,e.clientY]};const pick=(e:PointerEvent)=>{if(Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;const rect=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-rect.left)/rect.width*2-1,-((e.clientY-rect.top)/rect.height)*2+1);ray.setFromCamera(pointer,cam);const hit=ray.intersectObjects([...meshes.values()],false)[0];if(hit)callbacks.current.onSelect(hit.object.userData.id);};
  renderer.domElement.addEventListener('pointerdown',start);renderer.domElement.addEventListener('pointerup',pick);
  sceneState.current={meshes,lines,controls,cam,renderer,ground,scene,sun,reset:()=>{cam.position.copy(defaultPosition);cam.zoom=1;cam.updateProjectionMatrix();controls.target.set(0,1.15,0);controls.update();},zoom:(factor:number)=>{cam.zoom=Math.max(.35,Math.min(5,cam.zoom*factor));cam.updateProjectionMatrix();}};
  let frame=0;const animate=()=>{frame=requestAnimationFrame(animate);controls.update();renderer.render(scene,cam);for(const l of tagPositions){const p=l.point.clone().project(cam);l.el.style.transform='translate(-50%, -50%)';l.el.style.left=((p.x+1)*el.clientWidth/2)+'px';l.el.style.top=((1-p.y)*el.clientHeight/2)+'px';l.el.style.display=p.z>1?'none':'';}};animate();
  return()=>{cancelAnimationFrame(frame);observer.disconnect();renderer.domElement.removeEventListener('pointerdown',start);renderer.domElement.removeEventListener('pointerup',pick);controls.dispose();scene.traverse(o=>{if(o instanceof THREE.Mesh||o instanceof THREE.Line){o.geometry.dispose();if(!Array.isArray(o.material))o.material.dispose();}});renderer.dispose();renderer.domElement.remove();tagPositions.forEach(t=>t.el.remove());sceneState.current=null;};
 },[model]);
 useEffect(()=>{const s=sceneState.current;if(!s)return;
 s.renderer.setClearColor(dark?'#1e252c':'#f8f8f6');
 s.ground.material.color.set(dark?'#1e252c':'#f8f8f6');s.sun.intensity=dark?1.6:2.1;
 s.scene.traverse((o:any)=>{if(o.userData.module&&o.material)o.material.color.set(dark?'#3b4650':'#e4e6e5')});
 const linked=new Set<string>();model.edges.forEach(e=>{if(e.source===selected)linked.add(e.target);if(e.target===selected)linked.add(e.source);});
 const max=Math.max(1,...model.files.map(f=>metric==='loc'?f.loc:metric==='complexity'?f.complexity||0:f.findings.length));for(const f of model.files){const mesh=s.meshes.get(f.id);if(!mesh)continue;const val=metric==='loc'?f.loc:metric==='complexity'?f.complexity||0:f.findings.length;const h=.4+Math.sqrt(val/max)*2.65;mesh.scale.y=h/mesh.userData.baseHeight;mesh.position.y=.15+h/2;const color=!visible.has(f.id)?(dark?new THREE.Color('#303c46'):faded):f.id===selected?(dark?new THREE.Color('#88b6d8'):blue):linked.has(f.id)?(dark?new THREE.Color('#6389a4'):related):metric==='findings'&&f.findings.length?new THREE.Color('#bd8458'):(dark?new THREE.Color('#73838f'):base);(mesh.material as THREE.MeshStandardMaterial).color.copy(color);(mesh.material as THREE.MeshStandardMaterial).transparent=!visible.has(f.id);(mesh.material as THREE.MeshStandardMaterial).opacity=visible.has(f.id)?1:.22;}
 for(const e of s.lines){e.line.visible=edges&&visible.has(e.source)&&visible.has(e.target);e.line.material.opacity=selected?(e.source===selected||(e.target===selected)? .85 : .08):.35;}
 },[model,selected,module,visible,metric,edges,dark]);
 return <div className="city-wrap"><div className="city-canvas" ref={mount}><div className="labels" ref={labels}/>{error&&<div className="webgl-fallback"><p>3D is unavailable on this device. Select a file below.</p>{model.files.filter(f=>visible.has(f.id)).map(f=><button key={f.id} onClick={()=>onSelect(f.id)}>{f.path}</button>)}</div>}</div><div className="city-tools"><button onClick={()=>sceneState.current?.zoom(1.2)} title="Zoom in">＋</button><button onClick={()=>sceneState.current?.zoom(.83)} title="Zoom out">−</button><button onClick={()=>sceneState.current?.reset()} title="Reset camera">↺</button></div><div className="city-hint">Drag to orbit · Scroll to zoom · Click a building</div></div>;
}
