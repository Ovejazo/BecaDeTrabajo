# USACH Drupal Nivel 3

El proyecto usa Drupal 11 con DDEV. Incluye el tema activo usach_theme_nuevo, el tema anterior usach_theme para restaurar bases que aún lo tienen instalado y el módulo usach_secciones. Los bloques opcionales incluyen ejemplos de Biblioteca digital, Preguntas frecuentes e Indicadores.

## Levantar el proyecto

Desde la carpeta Nivel3, con Docker y DDEV disponibles:

~~~sh
ddev start
ddev composer install
~~~

~~~sh
PS C:\WINDOWS\System32> $ddev = "$env:USERPROFILE\Proyectos\drupal-docker\ddev\ddev.exe"
PS C:\WINDOWS\System32> & $ddev start proyecto-nivel2 usach-nivel3
~~~
Abre http://usach-nivel3.ddev.site:8080/ o consulta la dirección con ddev describe. Si ya tienes otro proyecto local con el nombre usach-nivel3, usa un nombre distinto para esta copia.

Para una instalación nueva, sigue el instalador de Drupal y luego activa el tema usach_theme_nuevo y el módulo usach_secciones. Los bloques de ejemplo se pueden habilitar en Diseño de bloques, en la región Módulos opcionales.

Para recuperar la portada existente, usa un respaldo privado de Nivel 3 y sus archivos subidos. Copia los archivos públicos a sites/default/files y ejecuta en el proyecto de destino:

~~~sh
ddev import-db --file=/ruta/al/respaldo-nivel3.sql.gz
ddev exec php vendor/bin/dr cache:rebuild
~~~

La importación reemplaza la base de datos del proyecto activo. El código se reconstruye con Composer. La base, las cuentas, los archivos subidos por Drupal y los ajustes locales se mantienen fuera de esta carpeta versionada.
