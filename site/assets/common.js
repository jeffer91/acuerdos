import {config} from './config.js';
export const $=id=>document.getElementById(id);
export const courses=[{id:5,title:"Diseño de Organizadores Gráficos como herramienta de innovación pedagógica en la Educación Superior",reference_date:"2026-05-22",support:"total",percentage:100,base_code:"UGPA-RGI2-{n}-PRO-134-2026-05",active:true},{id:8,title:"Taller para el Fortalecimiento de la Calidad de los Materiales Educativos y los Recursos Didácticos",reference_date:"2026-08-24",support:"total",percentage:100,base_code:"UGPA-RGI2-{n}-PRO-134-2026-08",active:true}];
export const configured=Boolean(config.apiKey&&config.projectId&&config.appId);
export const dateText=v=>v?new Date(v+'T12:00:00Z').toLocaleDateString('es-EC',{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'}):'Sin configurar';
export function message(el,msg,ok=false){el.textContent=msg;el.className=ok?'success':'error';}
export function node(tag,txt){const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;return e}
let backend;
const key='acuerdos_config_demo_2026';
const fb=()=>backend??=import('./firebase.js');
export function getLocalCourses(){try{return courses.map(c=>({...c,...JSON.parse(localStorage.getItem(key)||'[]').find(x=>x.id===c.id)}))}catch{return courses}}
export function saveLocalCourse(c){const current=getLocalCourses();localStorage.setItem(key,JSON.stringify(current.map(x=>x.id===c.id?c:x)))}
export async function getRemoteCourses(){return (await fb()).getCourses()}
export async function getCourses(){if(configured){const saved=await getRemoteCourses();return courses.map(c=>({...c,active:false,...saved.find(x=>x.id===c.id)}))}return getLocalCourses()}
export async function saveCourse(c){if(configured)return (await fb()).saveCourse(c);return saveLocalCourse(c)}
export async function submitAgreement(r){if(configured)await (await fb()).submitAgreement(r)}
export function validId(s){if(!/^\d{10}$/.test(s)||+s.slice(0,2)<1||+s.slice(0,2)>24||+s[2]>5)return false;let n=0;for(let i=0;i<9;i++){let x=+s[i]*(i%2===0?2:1);n+=x>9?x-9:x}return (10-n%10)%10===+s[9]}
export function normalizeName(s){return s.trim().replace(/\s+/g,' ')}
export function csv(rows){const esc=v=>'"'+String(v??'').replace(/^[=+\-@\t\r]/,"'$&").replace(/"/g,'""')+'"';const keys=['code','cedula','full_name','career','course_id','created_at'];const data='\ufeff'+[keys.join(';'),...rows.map(r=>keys.map(k=>esc(r[k])).join(';'))].join('\r\n');const u=URL.createObjectURL(new Blob([data],{type:'text/csv;charset=utf-8'}));const a=node('a');a.href=u;a.download='acuerdos-2026.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
