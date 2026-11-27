# Acuerdos de patrocinio ITSQMET
Período abril–septiembre 2026; exclusivamente mayo y agosto.
- Docente: /acuerdos/docente/
- Administrador: /acuerdos/admin/
## Activación (no utilizar con datos reales hasta completar)
1. Crear proyecto Supabase exclusivo y ejecutar backend/schema.sql.
2. Crear usuario administrador en Auth, deshabilitar registro público y asignar **app_metadata** `{"acuerdos_admin":true}` desde el servidor (no user_metadata). Usar contraseña robusta.
3. Poner URL y clave publicable en site/assets/config.js. No poner claves secretas.
4. Verificar RLS y probar invitación, emisión, duplicados, descarga, ausencia de accesos anónimos a datos personales.
5. Importar en privado el registro histórico completo de acuerdos y ajustar contadores antes de habilitar los cursos. Los máximos observados 06 y 03 son solo mínimos de reserva. No se incluyeron datos personales ni PDFs firmados.
6. Validar membrete, responsables autorizados, fechas reales, cláusulas y prueba visual de PDF de cuatro páginas antes de activar. Las fechas de referencia son históricas; el PDF no certifica firma ni aprobación previa.
GitHub Actions publica exclusivamente site/. Los dos portales son públicos; administración y emisión requieren autorización. Los códigos de invitación se entregan privadamente. Los cursos permanecen deshabilitados inicialmente. El PDF es una reconstrucción textual, sin membrete original ni firmas. CSV abre en Excel. La corrección de acuerdos emitidos requiere procedimiento administrativo controlado (no se permite sobrescribir registros).
