import {validId} from './common.js';
const clean=v=>String(v??'').trim().replace(/\s+/g,' ');
export const norm=v=>clean(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const keyNorm=v=>norm(v).replace(/ /g,'');
const aliases={name:['nombrecompleto','nombrescompletos','nombreapellido','nombresapellidos','apellidosynombres','apellidosnombres','nombresyapellidos','docente','nombredocente','fullname','displayname','nombre','nombres','name'],first:['nombres','primernombre','firstname','nombre'],last:['apellidos','apellido','lastname','surname'],id:['cedula','numerocedula','numerodecedula','numeroidentificacion','identificacion','documentoidentidad','documento','dni','ci','cédulaidentidad'],career:['nombrecarrera','carrera','carreras','carreradocente','programa','carreranombre','career','codigocarrera','idcarrera','carreraid']};
function scalar(v){return typeof v==='string'||typeof v==='number'?clean(v):''}
function field(o,names){for(const name of names){const k=Object.keys(o).find(x=>keyNorm(x)===keyNorm(name));if(k!==undefined){const v=o[k];if(scalar(v))return scalar(v);if(v&&typeof v==='object'&&!Array.isArray(v)){const nested=field(v,['nombre','nombrecarrera','label','name','id','codigo']);if(nested)return nested}}}return ''}
function explicit(o,path){if(!path)return '';let x=o;for(const k of path.split('.')){if(!x||typeof x!=='object'||!Object.hasOwn(x,k))return '';x=x[k]}return scalar(x)}
function idFormat(v){const x=scalar(v).replace(/[ .-]/g,'');if(/^\d{9}$/.test(x)&&validId('0'+x))return '0'+x;return validId(x)?x:''}
export function extractRecords(data,map={},careerMap={}){const out=[],seen=new Set();let visited=0;
function walk(o,k='',depth=0){if(!o||typeof o!=='object'||depth>12||++visited>100000)return;
 if(!Array.isArray(o)){
 const first=map.first?explicit(o,map.first):field(o,aliases.first),last=map.last?explicit(o,map.last):field(o,aliases.last);
 const full=map.name?explicit(o,map.name):(first&&last?first+' '+last:field(o,aliases.name));
 const id=idFormat(map.id?explicit(o,map.id):field(o,aliases.id))||(!map.id?idFormat(k):'');
 const raw=map.career?explicit(o,map.career):field(o,aliases.career);
 const career=Object.hasOwn(careerMap,raw)?careerMap[raw]:raw;
 if(full&&norm(full).split(' ').length>=2&&(id||career)){const sig=[norm(full),id,norm(career)].join('|');if(!seen.has(sig)){seen.add(sig);out.push({name:full,cedula:id,career,rawCareer:raw})}}
 }
 for(const [child,v] of Object.entries(o))if(v&&typeof v==='object')walk(v,child,depth+1);
}
walk(data);return out;}
export function extractCareers(data){const out=Object.create(null);if(!data||typeof data!=='object')return out;for(const [k,v] of Object.entries(data)){const name=scalar(v)|| (v&&typeof v==='object'?field(v,['nombrecarrera','nombre','carrera','label','name','descripcion']):'');if(name){out[k]=name;if(v&&typeof v==='object'){for(const alias of ['id','codigo','codigocarrera']){const id=field(v,[alias]);if(id)out[id]=name}}}}return out}
const sorted=v=>norm(v).split(' ').filter(Boolean).sort().join(' ');
function distance(a,b){let row=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));row=next}return row[b.length]}
export function matchRecords(name,records){const n=norm(name),s=sorted(name);const exact=records.filter(r=>norm(r.name)===n||sorted(r.name)===s);if(exact.length===1)return {status:'exact',candidates:exact};if(exact.length>1)return {status:'review',candidates:exact};const nt=new Set(n.split(' '));const candidates=records.map(r=>{const rt=new Set(norm(r.name).split(' ')),same=[...nt].filter(x=>rt.has(x)).length;const overlap=same/Math.max(nt.size,rt.size);const sim=1-distance(s,sorted(r.name))/Math.max(s.length,sorted(r.name).length,1);return {r,score:Math.max(overlap,sim)}}).filter(x=>x.score>=.65).sort((a,b)=>b.score-a.score).slice(0,5).map(x=>x.r);return {status:candidates.length?'review':'none',candidates}}
export function applyCandidate(row,candidate){if(candidate.cedula&&!row.cedula)row.cedula=candidate.cedula;if(candidate.career&&!row.career)row.career=candidate.career;return row}
