export type Finding={line:number;rule:string;severity:string};
export type FileNode={id:string;path:string;name:string;module:string;language:string;loc:number;nonblank:number;complexity:number|null;method:string;imports:string[];functions:{name:string;line:number;kind:string}[];findings:Finding[];preview:string};
export type Model={name:string;files:FileNode[];edges:{source:string;target:string}[];activity:{date:string;count:number}[];skipped:number;analysis:string;limits:{files:number;bytes:number}};
export type Metric='loc'|'complexity'|'findings';
