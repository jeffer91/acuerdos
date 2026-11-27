// Formato institucional comprobado en portadas y respaldo de noviembre 2026.
export function agreementCode(id,existing){if(id!==5&&id!==8)throw Error('Capacitación inválida.');const month=String(id).padStart(2,'0');const pattern=new RegExp('^UGPA-RGI2-(?:0[1-9]|[1-9][0-9]+)-PRO-134-2026-'+month+'$');return typeof existing==='string'&&pattern.test(existing.trim())?existing.trim():'UGPA-RGI2-XX-PRO-134-2026-'+month;}
export function codeLines(value){const m=/^(UGPA-RGI2-(?:\d+|XX)-)(PRO-134-2026-(?:05|08))$/.exec(value);return m?[m[1],m[2]]:[String(value)];}
