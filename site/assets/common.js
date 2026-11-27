import {config} from './config.js';
export const $=id=>document.getElementById(id);
export const courses=[{id:5,title:"Diseño de Organizadores Gráficos como herramienta de innovación pedagógica en la Educación Superior",reference_date:"2026-05-22",support:"total",percentage:100,base_code:"UGPA-RGI2-{n}-PRO-134-2026-05",active:true},{id:8,title:"Taller para el Fortalecimiento de la Calidad de los Materiales Educativos y los Recursos Didácticos",reference_date:"2026-08-24",support:"total",percentage:100,base_code:"UGPA-RGI2-{n}-PRO-134-2026-08",active:true}];
export const configured=Boolean(config.url&&config.key);
export const dateText=v=>v?new Date(v+'T12:00:00Z').toLocaleDateString('es-EC',{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'}):'Sin configurar';
export function message(el,msg,ok=false){el.textContent=msg;el.className=ok?'success':'error';}
export function node(tag,txt){const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;return e}
let token='';
export function setToken(t){token=t||''}
export async function api(path,{method='GET',body,prefer}={}){if(!configured)throw Error('Base de datos pendiente de configuración. No se enviaron datos.');const headers={apikey:config.key,'Content-Type':'application/json'};if(token)headers.Authorization='Bearer '+token;if(prefer)headers.Prefer=prefer;const r=await fetch(config.url.replace(/\/$/,'')+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),cache:'no-store'});const raw=await r.text();let data;try{data=JSON.parse(raw)}catch{data=raw}if(!r.ok)throw Error(data?.message||data?.error_description||'Error de conexión ('+r.status+')');return data}
export const rpc=(name,body)=>api('/rest/v1/rpc/'+name,{method:'POST',body});
export const getCourses=()=>configured?api('/rest/v1/ac_courses?select=*&order=id'):Promise.resolve(courses);
export function validId(s){if(!/^\d{10}$/.test(s)||+s.slice(0,2)<1||+s.slice(0,2)>24||+s[2]>5)return false;let n=0;for(let i=0;i<9;i++){let x=+s[i]*(i%2===0?2:1);n+=x>9?x-9:x}return (10-n%10)%10===+s[9]}
export function normalizeName(s){return s.trim().replace(/\s+/g,' ')}
export function csv(rows){const esc=v=>'"'+String(v??'').replace(/^[=+\-@\t\r]/,"'$&").replace(/"/g,'""')+'"';const keys=['code','cedula','full_name','career','course_id','created_at'];const data='\ufeff'+[keys.join(';'),...rows.map(r=>keys.map(k=>esc(r[k])).join(';'))].join('\r\n');const u=URL.createObjectURL(new Blob([data],{type:'text/csv;charset=utf-8'}));const a=node('a');a.href=u;a.download='acuerdos-2026.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
