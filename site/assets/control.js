export const pendingState='No hay firmado en Drive';
const str=v=>String(v??'').trim().replace(/\s+/g,' ');
const norm=v=>str(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function parseControl(matrix){
 if(!Array.isArray(matrix)||!matrix.length)throw Error('El archivo no tiene datos.');
 const header=matrix[0].map(norm);
 const indexes=['nombre del docente','patrocinio firmado - capacitacion 1','patrocinio firmado - capacitacion 2','observaciones'].map(h=>header.indexOf(h));
 if(indexes.slice(0,3).some(i=>i<0))throw Error('Formato incorrecto: se requieren las tres columnas del control de patrocinios.');
 const ci=header.findIndex(x=>['cedula','numero de cedula','numeroidentificacion'].includes(x)),ca=header.findIndex(x=>['carrera','nombrecarrera','nombre de la carrera'].includes(x));
 const rows=[],seen=new Set();let total=0,complete=0;
 for(let i=1;i<matrix.length;i++){const a=matrix[i];if(!a.some(x=>str(x)))continue;const name=str(a[indexes[0]]);if(!name)throw Error('Fila '+(i+1)+': falta el nombre.');const key=norm(name);if(seen.has(key))throw Error('Fila '+(i+1)+': nombre duplicado; revisa el Excel.');seen.add(key);const states=[a[indexes[1]],a[indexes[2]]].map(str);if(states.some(x=>![norm(pendingState),'firmado'].includes(norm(x))))throw Error('Fila '+(i+1)+': estado no reconocido.');const ids=[5,8].filter((x,j)=>norm(states[j])===norm(pendingState));total++;if(!ids.length){complete++;continue}rows.push({key,name,ids,cedula:ci>=0?str(a[ci]):'',career:ca>=0?str(a[ca]):'',notes:indexes[3]>=0?str(a[indexes[3]]):'',generated:[]});}
 return {total,complete,rows,may:rows.filter(r=>r.ids.includes(5)).length,aug:rows.filter(r=>r.ids.includes(8)).length};
}
