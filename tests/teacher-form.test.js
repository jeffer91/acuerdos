import test from 'node:test';import assert from 'node:assert/strict';import {prepareForm} from '../site/assets/teacher-form.js';
const data={names:' Juan Carlos ',surnames:' Pérez López ',cedula:'1710000009',career:'Software',ids:[5,8]};const courses=[{id:5,active:true},{id:8,active:true}];
test('formulario directo sin enlace individual',()=>{const out=prepareForm(data,courses);assert.equal(out.length,2);assert.equal(out[0].full_name,'JUAN CARLOS PÉREZ LÓPEZ');assert.equal(out[0].snapshot.id,5)});
test('solo se genera la capacitación elegida',()=>assert.deepEqual(prepareForm({...data,ids:[8]},courses).map(x=>x.snapshot.id),[8]));
test('rechaza datos o selección inválidos',()=>{assert.throws(()=>prepareForm({...data,ids:[]},courses));assert.throws(()=>prepareForm({...data,cedula:'0000000000'},courses));assert.throws(()=>prepareForm({...data,names:' '},courses));assert.throws(()=>prepareForm({...data,ids:[5]},[{id:5,active:false}]))});
