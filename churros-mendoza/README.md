# Churros Mendoza — Frontend

Maquetación web del club de fidelización basada en las capturas y fotografías proporcionadas.

## Abrir el proyecto

1. Extrae el ZIP.
2. Abre `index.html` con tu navegador, o abre la carpeta en VS Code.
3. Para servirlo por HTTP en desarrollo, abre una terminal dentro de la carpeta:

   ```powershell
   php -S localhost:8000
   ```

   Visita http://localhost:8000. Si no tienes PHP instalado, también puedes usar la extensión Live Server de VS Code.

No se necesita Node, npm, Composer ni una base de datos para esta primera etapa.

## Pantallas

| Archivo / URL | Vista |
| --- | --- |
| `index.html` | Inicio y tarjeta de fidelización |
| `sabores.html` | Catálogo de sabores |
| `visitas.html` | Historial para el cliente sin sesión |
| `cuenta.html?modo=registro` | Registro de cliente |
| `cuenta.html?modo=login` | Inicio de sesión de cliente |
| `encargado.html` | Acceso del encargado |
| `cuenta.html?modo=encargado` | Formulario de acceso del encargado |

## Organización

- `assets/css/styles.css`: paleta, tipografías, componentes y media queries.
- `assets/js/app.js`: menú móvil, estados del formulario y validación de demostración.
- `assets/img/`: las imágenes y el logotipo originales del negocio.
- `assets/fonts/`: DM Sans y Fraunces, con sus licencias SIL Open Font License.
- Bootstrap 5.3.3 se referencia por CDN. Las reglas propias cubren la maquetación y el responsive, por lo que no se necesita internet para ver el diseño. No se requiere el JavaScript de Bootstrap.

## Alcance de esta versión

- Navegación entre vistas, enlaces, formularios HTML y menú adaptable.
- La tarjeta usa el estado inicial (0 de 5 visitas). La regla representada es una recompensa al completar cinco visitas.
- La página del encargado no concede acceso ni permite modificar visitas todavía.
- No se envían ni almacenan credenciales; los formularios muestran un mensaje de prototipo después de la validación. Google muestra un aviso de integración pendiente.
- No se incluyó «Continuar con Lovable» porque es un proveedor de la app usada como referencia, no del proyecto PHP.
- Las fuentes se eligieron por su similitud visual; las capturas no contienen los archivos de fuente o estilos originales. Las medidas y los colores se aproximaron visualmente.

## Siguiente fase: Laravel + PostgreSQL o MySQL

1. Inicializar un proyecto Laravel y configurar el motor en `.env`.
2. Trasladar los recursos a `public/assets/`; convertir las páginas HTML a vistas Blade en `resources/views/`.
3. Extraer el encabezado y el pie al layout Blade compartido. Sustituir rutas estáticas por `route()` y rutas de recursos por `asset()`.
4. Implementar autenticación y autorización de roles (cliente, encargado). Usar peticiones POST, tokens CSRF, validación de servidor y contraseñas con hash. Sustituir el manejador de demostración del formulario por los endpoints reales.
5. Crear las tablas de clientes, visitas, recompensas y canjes. Considerar sucursales o comercios si después se requiere un SaaS multiempresa.
6. El servidor debe emitir códigos de tarjeta no predecibles, autorizar a los encargados para confirmar visitas y evitar visitas/canjes duplicados. El progreso proviene de la base de datos, nunca de valores modificables desde el navegador.
7. Integrar Google OAuth, si se desea, con un proveedor configurado en Laravel.

No utilizar esta maqueta como sistema de autenticación o de recompensas en producción sin implementar esos controles.
