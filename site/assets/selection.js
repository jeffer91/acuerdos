export const selectionKey=(row,id)=>row.key+'::'+id;
export function selectedAgreements(rows,keys){return rows.flatMap(r=>r.ids.filter(id=>keys.has(selectionKey(r,id))).map(id=>({r,id})))}
export function visibleAgreements(rows,query,filter){const normalize=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();const q=normalize(query);return rows.filter(r=>normalize(r.name).includes(q)).map(r=>({r,ids:r.ids.filter(id=>filter==='all'||id===Number(filter))})).filter(x=>x.ids.length)}
