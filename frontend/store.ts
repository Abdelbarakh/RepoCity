import {create} from 'zustand';
import demo from './demo.json';
import type {Model,Metric} from './types';
type State={model:Model;selected:string|null;module:string;language:string;search:string;metric:Metric;edges:boolean;tab:string;set:(v:Partial<State>)=>void;load:(model:Model)=>void};
export const useStore=create<State>(set=>({model:demo as Model,selected:'auth/service.py',module:'All',language:'All',search:'',metric:'loc',edges:true,tab:'Architecture',set:v=>set(v),load:model=>set({model,selected:null,module:'All',language:'All',search:'',tab:'Architecture'})}));
