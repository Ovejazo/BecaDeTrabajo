# Plantillas institucionales USACH

Este repositorio reúne el trabajo original de las plantillas web de nivel 2 y nivel 3 para la Universidad de Santiago de Chile. Cada nivel tiene su propio diseño. Las unidades pueden elegir qué secciones opcionales usar y en qué orden aparecen en la portada.

## Contenido del repositorio

| Carpeta | Contenido |
| --- | --- |
| [Nivel 2 en Drupal](Plantilla-nivel-2/Drupal/Nivel2-Nueva/) | Proyecto de nivel 2 y tema institucional. |
| [Práctica de nivel 2](Plantilla-nivel-2/Drupal/Practica/) | Implementación de práctica en Drupal con el tema de Historia. |
| [Nivel 3 en Drupal](Plantilla-nivel-3/) | Tema, archivos del sitio y exportación histórica de la base de datos. |
| [Prototipos de nivel 2 para WordPress](Plantilla-nivel-2/Wordpress/) | Prototipo HTML de nivel 2 con piezas reutilizables de cabecera y pie. |
| [Recursos de diseño](recursos/) | Maquetas, documentos e imágenes de referencia. |

## Instalaciones de trabajo y migración

Los sitios de trabajo se ejecutan con **DDEV y Docker**. Nivel 2 usa Drupal 10 y nivel 3 usa Drupal 11. Para reconstruirlos en otro equipo, usa la copia de entrega, que reúne la configuración de DDEV, los archivos de Composer, los temas, los módulos y sus instrucciones de instalación.

En la carpeta de trabajo original, esa copia está en `scratch/respaldo-plantillas-usach/repositorio/`. Su `README.md` explica cómo restaurar los dos sitios. La guía `drupal/nivel-3/docs/README.md` detalla cómo administrar la portada de nivel 3 y mantener su código. Como Git ignora `scratch/`, pide al equipo la copia de entrega o la URL del repositorio nuevo si llegaste aquí desde un clon.

Los respaldos actuales de las bases de datos se comparten por un canal privado. Las bases contienen el contenido y la configuración activa de cada sitio, incluidas sus vistas, menús y colocaciones de bloques.

## Secciones opcionales

En la versión de entrega, el módulo compartido `usach_secciones` ofrece Actividades, Alianzas, Biblioteca digital, Preguntas frecuentes e Indicadores para ambos niveles. En nivel 3, el administrador puede activar, desactivar y reordenar las secciones desde **Estructura → Diseño de bloques → USACH Nivel 3 NUEVO → Módulos opcionales**.
