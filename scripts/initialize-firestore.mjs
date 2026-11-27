import {config} from '../site/assets/config.js';
import {courses} from '../site/assets/common.js';
const root='https://firestore.googleapis.com/v1/projects/'+encodeURIComponent(config.projectId)+'/databases/(default)/documents';
const key='?key='+encodeURIComponent(config.apiKey);
const encode=v=>v===null?{nullValue:null}:typeof v==='boolean'?{booleanValue:v}:typeof v==='number'?{integerValue:String(v)}:{stringValue:v};
const call=(path,options={})=>fetch(root+path+key,{...options,signal:AbortSignal.timeout(20000),headers:{'Content-Type':'application/json',...(options.headers||{})}});
async function requireStatus(res,expected,label){if(!expected.includes(res.status)){const body=await res.json().catch(()=>({}));throw Error(label+': HTTP '+res.status+' '+(body.error?.status||''))}}
async function main(){
 if(!config.projectId||!config.apiKey)throw Error('Configuración Firebase incompleta');
 // No se consulta ningún documento existente con datos reales.
 const privateProbe=await call('/acuerdos_submissions/00000000-0000-4000-8000-000000000000');
 await requireStatus(privateProbe,[403],'Lectura privada: se esperaba PERMISSION_DENIED');
 console.log('OK: consulta anónima de solicitudes bloqueada');
 for(const c of courses){
  const path='/acuerdos_courses/'+c.id;
  const read=await call(path);
  if(read.status===200){console.log('Curso '+c.id+': existente, sin cambios');continue}
  await requireStatus(read,[404],'Lectura de curso '+c.id);
  const data={...c,start_date:null,end_date:null,hours:null,reviewer:'Msc. Jefferson Villarreal',approver:'Alex León Tito',active:true};
  const fields=Object.fromEntries(Object.entries(data).map(([k,v])=>[k,encode(v)]));
  const res=await fetch(root+'/acuerdos_courses?documentId='+c.id+'&key='+encodeURIComponent(config.apiKey),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields}),signal:AbortSignal.timeout(20000)});
  await requireStatus(res,[200,201,409],'Creación de curso '+c.id);
  const check=await call(path);await requireStatus(check,[200],'Verificación de curso '+c.id);
  console.log('OK: curso '+c.id+' disponible'+(res.status===409?' (ya existente)':' (creado)'));
 }
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
