import test from 'node:test';import assert from 'node:assert/strict';import {parseControl} from '../site/assets/control.js';
const header=['Nombre del docente','Patrocinio firmado - Capacitación 1','Patrocinio firmado - Capacitación 2','Observaciones'];
const F='Firmado',P='No hay firmado en Drive';
test('excluye firmados y conserva los pendientes exactos',()=>{const x=parseControl([header,['A',F,F,''],['B',P,F,''],['C',F,P,''],['D',P,P,'']]);assert.equal(x.total,4);assert.equal(x.complete,1);assert.equal(x.rows.length,3);assert.equal(x.may,2);assert.equal(x.aug,2);assert.deepEqual(x.rows.map(r=>r.ids),[[5],[8],[5,8]])});
test('no interpreta estados ambiguos ni nombres duplicados',()=>{assert.throws(()=>parseControl([header,['A','Otro',F,'']]));assert.throws(()=>parseControl([header,['A',P,F,''],['a',P,F,'']]))});
