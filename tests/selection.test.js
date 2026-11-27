import test from 'node:test';import assert from 'node:assert/strict';import {selectionKey,selectedAgreements,visibleAgreements} from '../site/assets/selection.js';
const rows=[{key:'a',name:'Ána Ejemplo',ids:[5,8]},{key:'b',name:'Otro Docente',ids:[8]}];
test('ningún acuerdo se selecciona por defecto',()=>assert.deepEqual(selectedAgreements(rows,new Set()),[]));
test('ZIP incluye solo cursos explícitamente seleccionados y nunca uno firmado',()=>{const set=new Set([selectionKey(rows[0],5),selectionKey(rows[1],5)]);assert.deepEqual(selectedAgreements(rows,set).map(x=>[x.r.key,x.id]),[['a',5]])});
test('filtros por nombre sin tilde y curso',()=>{assert.deepEqual(visibleAgreements(rows,'ana','8').map(x=>[x.r.key,x.ids]),[['a',[8]]]);assert.equal(visibleAgreements(rows,'otro','5').length,0)});
test('selecciones se conservan al cambiar filtros',()=>{const set=new Set([selectionKey(rows[0],5),selectionKey(rows[1],8)]);assert.equal(visibleAgreements(rows,'ana','5').length,1);assert.equal(selectedAgreements(rows,set).length,2)});
