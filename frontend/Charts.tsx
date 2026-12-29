import {useEffect,useRef} from 'react';
import * as echarts from 'echarts';
export function Chart({option,onClick}:{option:any,onClick?:(name:string)=>void}){
 const ref=useRef<HTMLDivElement>(null),callback=useRef(onClick);callback.current=onClick;
 useEffect(()=>{if(!ref.current)return;const c=echarts.init(ref.current);c.setOption(option);c.on('click',(p:any)=>callback.current?.(p.name));const observer=new ResizeObserver(()=>c.resize());observer.observe(ref.current);return()=>{observer.disconnect();c.dispose();};},[option]);return <div className="echart" ref={ref}/>;
}
