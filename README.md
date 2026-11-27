# Acuerdos ITSQMET · abril–septiembre 2026
Dos enlaces públicos sin autenticación: /acuerdos/docente/ y /acuerdos/admin/. Hosting GitHub Pages; backend Firestore (Firebase Spark), proyecto encuesta-doc.
## Configuración
1. Proyecto existente encuesta-doc, app web docu. Firestore creado; no activar Authentication.
2. Configuración web pública cargada en site/assets/config.js. No usar cuentas de servicio.
3. Revisar y probar firestore.rules antes de publicar. Los cambios de capacitaciones son públicos y cualquiera puede modificarlos; NO usar esta modalidad para emisión oficial. Los envíos personales solo permiten creación, nunca lectura desde navegador. Revisar registros desde consola Firebase con permisos de propietario. La recepción pública es susceptible de spam y suplantación; habilitar App Check y controlar cuotas antes de uso real.
4. El flujo Inicializar Firebase comprueba que las solicitudes no sean legibles de forma anónima y crea únicamente cursos inexistentes. No sobrescribe cursos existentes. Fechas de inicio y fin y horas quedan sin completar hasta confirmación. También pueden guardarse desde el panel público. Confirmar fechas, horas, responsables, cláusulas y membrete.
5. Hasta configurar Firebase, cambios de cursos locales al navegador; PDF local, sin guardar datos personales. Los PDF son borradores con identificador aleatorio, no un código oficial. La numeración histórica y verificación de identidad se mantienen fuera de la app; no se garantiza ausencia de duplicados de docentes.
6. No publicar datos de cédula, nombres, firmas ni documentos originales en GitHub.
El esquema anterior de Supabase no se utiliza. La configuración se cargó en GitHub; la publicación de reglas en Firebase y pruebas remotas están pendientes. No modificar reglas de otros sistemas sin revisión.

## Gestión centralizada de pendientes
El administrador importa el Excel localmente (hoja Control conjunto), se excluyen los acuerdos firmados y se genera un ZIP o PDFs individuales. No se publican los nombres en GitHub ni se cargan a Firestore. Las cédulas y carreras faltantes se completan manualmente o se dejan espacios en blanco; los documentos son borradores. El portal docente ya no emite documentos libremente. La descarga no modifica el estado firmado del Excel.

## Descargas selectivas
La página /acuerdos/descargas/ sustituye la descarga masiva desde el administrador. Cada archivo Excel se lee localmente; la selección inicial es vacía y el ZIP contiene únicamente los acuerdos pendientes seleccionados explícitamente. Los filtros no cambian la selección. Se mantiene la descarga PDF individual.

## Cruce de docentes con Repaso-Fire
En Descargas, después de importar el Excel, abrir el cruce opcional. Consultar explícitamente una ruta concreta de Realtime Database o importar JSON. El catálogo de carreras es opcional; mapeo avanzado de nombres de campos. Coincidencias exactas únicas completan vacíos; aproximadas, homónimos y conflictos requieren revisión. No se modifica Repaso-Fire ni se persisten los datos de docentes. La base Repaso-Fire tiene reglas públicas según la captura del propietario: proteger los datos de origen es una tarea separada. No usar para emisión oficial sin revisión institucional.

## Respaldo real de Repaso-Fire
Importar TXT/JSON completo de forma local (admite BOM). Se identifican las cuatro colecciones conocidas y se agrupa por cédula. Se priorizan patrocinios Quito de mayo/agosto 2026; se conservan códigos existentes únicamente del mes correcto. Las discrepancias requieren revisión. La copia no se publica ni se importa a Firebase. Logo suministrado incorporado en portada y páginas interiores.

## Portal docente reactivado
Desde Descargas, cargar control y respaldo, verificar cédula y generar Enlace docente. Se comparte de forma privada. El enlace contiene un paquete cifrado localmente con una clave derivada de la cédula; no se publica una lista global ni se guardan datos en Firebase. El portal general acepta el enlace y la cédula. El paquete no constituye autenticación fuerte ni autorización institucional: cualquiera con enlace y cédula puede abrirlo, y el cliente público no certifica autenticidad, caducidad o revocación. Solo borradores. El estado de pendientes es una instantánea del Excel al crear el enlace.
