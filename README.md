# Acuerdos ITSQMET · abril–septiembre 2026
Dos enlaces públicos sin autenticación: /acuerdos/docente/ y /acuerdos/admin/. Hosting GitHub Pages; backend previsto Firestore (Firebase Spark).
## Configuración
1. Crear proyecto Firebase dedicado, registrar app web y crear Firestore en modo producción. No activar Authentication.
2. Pegar los datos de configuración web pública en site/assets/config.js. No usar cuentas de servicio.
3. Revisar y probar firestore.rules antes de publicar. Los cambios de capacitaciones son públicos y cualquiera puede modificarlos; NO usar esta modalidad para emisión oficial. Los envíos personales solo permiten creación, nunca lectura desde navegador. Revisar registros desde consola Firebase con permisos de propietario. La recepción pública es susceptible de spam y suplantación; habilitar App Check y controlar cuotas antes de uso real.
4. Guardar las dos capacitaciones desde el panel público para crear los documentos courses/5 y courses/8 antes de recibir envíos. Confirmar fechas, horas, responsables, cláusulas y membrete.
5. Hasta configurar Firebase, cambios de cursos locales al navegador; PDF local, sin guardar datos personales. Los PDF son borradores con identificador aleatorio, no un código oficial. La numeración histórica y verificación de identidad se mantienen fuera de la app; no se garantiza ausencia de duplicados de docentes.
6. No publicar datos de cédula, nombres, firmas ni documentos originales en GitHub.
El esquema anterior de Supabase no se utiliza. No se ha desplegado ningún proyecto Firebase todavía.
