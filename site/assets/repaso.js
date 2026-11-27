import {norm,matchRecords} from './cross-match.js';import {validId} from './common.js';
const clean=v=>String(v??'').trim().replace(/\s+/g,' ');
const sorted=v=>norm(v).split(' ').sort().join(' ');
const values=o=>Object.values(o??{}).filter(x=>x&&typeof x==='object');
export function extractRepaso(root){const groups=new Map();
function add(x,priority,kind){const name=clean(x.docente||x.nombre),cedula=clean(x.cedula),career=clean(x.carrera);if(!name||!validId(cedula))return;const arr=groups.get(cedula)||[];const code=clean(x.codigo),m=/^UGPA-RGI2-\d+-PRO-134-2026-(05|08)$/.exec(code);const id=kind==='patrocinio'&&norm(x.sede)==='quito'&&m?Number(m[1]):null;arr.push({name,cedula,career,priority,kind,id,code:id?code:''});groups.set(cedula,arr)}
for(const by of values(root.patrociniosGenerados))for(const x of values(by)){const q=norm(x.sede)==='quito'&&/-2026-(05|08)$/.test(clean(x.codigo));add(x,q?1:4,'patrocinio')}
for(const by of values(root.planesGenerados))for(const x of values(by))add(x,2,'plan');
for(const x of values(root.seguimientoGenerados))add(x,3,'seguimiento');
for(const x of values(root.docentesSinFormacion))add(x,5,'formacion');
const out=[];
for(const [cedula,arr] of groups){arr.sort((a,b)=>a.priority-b.priority);const valid=arr.filter(x=>x.career),top=valid[0]?.priority;const options=[...new Set(valid.filter(x=>x.priority===top).map(x=>x.career))];const careers=options.filter((x,i)=>options.findIndex(y=>norm(x)===norm(y))===i);const codes={};for(const id of [5,8]){const rows=arr.filter(x=>x.id===id),u=[...new Set(rows.map(x=>x.code))];if(u.length===1)codes[id]=u[0]}const aliases=[...new Set(arr.map(x=>x.name))];out.push({name:arr[0].name,aliases,cedula,career:careers.length===1?careers[0]:'',careers,codes,source:arr[0].kind})}return out}
export function findRepaso(name,records){const key=sorted(name),exact=records.filter(r=>r.aliases.some(a=>sorted(a)===key));if(exact.length===1&&exact[0].careers.length<=1)return {status:'exact',candidates:exact};if(exact.length)return {status:'review',candidates:exact};const expanded=records.flatMap(r=>r.aliases.map(name=>({...r,name})));const m=matchRecords(name,expanded);const unique=[...new Map(m.candidates.map(c=>[c.cedula,c])).values()];return {status:unique.length?'review':'none',candidates:unique}}
export function assignRepaso(r,c,overwrite=false){if(overwrite||!r.cedula)r.cedula=c.cedula;if(overwrite||!r.career)r.career=c.career||'';r.sourceCodes=r.cedula===c.cedula?{...c.codes}:{};r.sourceId=c.cedula;return r}
