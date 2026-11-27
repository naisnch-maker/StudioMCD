# StudioMCD — Análisis de Mercado

## Título del Proyecto y Descripción General

StudioMCD es una aplicación web para consultar y compartir opiniones sobre empresas desde un solo lugar. Busca resolver la falta de una vista centralizada sobre la experiencia de clientes: reúne reseñas, puntuaciones, indicadores de reputación y encuestas por categoría.

La aplicación ofrece perfiles de Usuario, Comunidad y Empresa. Usuario y Comunidad pueden publicar reseñas y votar encuestas; Comunidad también puede crear encuestas comunitarias. Las empresas pueden administrar su perfil, personalizar el logo, publicar encuestas y consultar análisis de compra, comparación competitiva y estrategias de campaña. El panel de configuración conserva un historial de alertas aun cuando no se autoricen las notificaciones del navegador.

## Tecnologías y Librerías Utilizadas

- **HTML5:** estructura de la interfaz y formularios.
- **CSS3:** diseño adaptable, componentes visuales, temas claro/oscuro y control de brillo.
- **JavaScript (ES6+):** interacción de la interfaz, validaciones y lógica de reseñas, empresas y encuestas. No se utiliza un framework frontend.
- **JSON:** formato de `data.json`, que contiene datos de ejemplo. La aplicación actualmente mantiene sus datos de muestra iniciales en `app.js`; no carga `data.json` directamente.
- **Supabase:** autenticación, base de datos PostgreSQL, almacenamiento de logos, actualizaciones en tiempo real y políticas RLS.
- **Supabase JavaScript SDK v2:** se carga desde jsDelivr para conectar el navegador con Supabase.
- **Google Fonts — Plus Jakarta Sans:** tipografía de la interfaz.
- **Python 3 (opcional):** puede utilizarse únicamente para servir los archivos estáticos en desarrollo. Python, Pandas y otros paquetes de Python no son dependencias de la aplicación.

## Estructura del Repositorio

| Archivo o carpeta | Propósito |
| --- | --- |
| `README.md` | Documentación del proyecto, requisitos, configuración y guía de uso. |
| `index.html` | Página principal, estructura de los módulos, formularios y carga de scripts y estilos. |
| `style.css` | Estilos, diseño adaptable y temas de la aplicación. |
| `app.js` | Lógica de interfaz, autenticación, edición de cuenta, reseñas, empresas, drivers de compra calculados desde reseñas, simulador de campaña, diagnóstico estratégico, comparador de empresas, encuestas, logos por categoría, configuración, idiomas, brillo, notificaciones y datos de muestra iniciales. |
| `data.json` | Conjunto de reseñas de ejemplo en formato JSON. No se carga directamente en la versión actual. |
| `supabase-config.js` | URL del proyecto Supabase y clave publicable utilizada por el navegador. |
| `supabase-client.js` | Inicializa el cliente JavaScript de Supabase y la persistencia de sesión. |
| `supabase/schema.sql` | Crea las tablas, funciones, triggers, políticas RLS, desafíos obligatorios para nuevas cuentas, encuestas comunitarias con vencimiento, límite de 30 días para cambios de @usuario, bucket de logos y publicación Realtime. |
| `supabase/functions/account-security/index.ts` | Verifica las respuestas de desafío y elimina cuentas autenticadas mediante la API Admin, sin exponer la clave de servicio al navegador. |
| `supabase/config.toml` | Configura la verificación JWT de la Edge Function de seguridad de cuenta. |
| `SUPABASE_SETUP.md` | Instrucciones complementarias para configurar Supabase Auth y los identificadores de usuario. |
| `avance-proyecto-nailet.zip` | Archivo comprimido del proyecto; no es necesario para ejecutar la copia descomprimida. |

## Instrucciones de Instalación y Configuración

### Requisitos

- Un navegador web moderno.
- Conexión a Internet para cargar el SDK de Supabase y la tipografía.
- Un proyecto Supabase configurado.
- Para ejecutar el servidor local de ejemplo: Python 3. No se requieren `npm install`, compilación ni dependencias locales.

### Configurar Supabase

1. Crea un proyecto en [Supabase](https://supabase.com/).
2. En **SQL Editor**, ejecuta el contenido completo de `supabase/schema.sql`. El script admite los roles Usuario, Comunidad y Empresa, configura las políticas RLS para encuestas comunitarias, cierra las encuestas comunitarias a los siete días, guarda los hashes de desafíos en una tabla privada, establece el bucket público `company-logos`, habilita Realtime y conserva el límite seguro de 30 días entre cambios de @usuario. El script es idempotente y solicita recargar la caché de PostgREST.
3. En `supabase-config.js`, configura la URL de tu proyecto y su **publishable key** (o la clave heredada `anon`, si corresponde). Esta clave está diseñada para uso en el cliente y debe protegerse mediante las políticas RLS del esquema.
4. **No** incluyas una clave `service_role` en archivos del navegador ni en el repositorio.
5. Enlaza el directorio con tu proyecto desde Supabase CLI y despliega la función de seguridad:

   ```powershell
   supabase login
   supabase link --project-ref TU_PROJECT_REF
   supabase functions deploy account-security
   ```

   La función usa las variables de entorno administradas por Supabase. No copies la clave `service_role` a `supabase-config.js` ni a otros archivos del cliente.
6. En **Authentication → URL Configuration**, configura el **Site URL** y añade las URLs de redirección permitidas. Para desarrollo local, agrega `http://localhost:5173/`; para producción, agrega la URL HTTPS pública de la aplicación.
7. En **Authentication → Sign In / Providers → Email**, desactiva **Confirm email** para que el registro devuelva una sesión de inmediato. El correo sigue siendo la credencial de acceso; `@usuario` es un identificador público único. SMTP no es necesario para ese registro, pero sí debes configurar el proveedor de correo de Supabase para enviar enlaces de recuperación de contraseña.

Los logos seleccionados desde la galería se almacenan públicamente en Supabase Storage y pueden verse desde otros dispositivos. El selector primero informa que la imagen elegida aparecerá en el perfil público; el navegador abre la galería solo tras la acción explícita de la persona.

El logo ilustrado se determina por rubro; desde **Mi empresa** se puede elegir individualmente un icono de categoría (café, joyas, deportes, gráfica/diseño, alimentos, retail y otras opciones), cargar una imagen y seleccionar uno de nueve fondos: amarillo, azul, marrón, rojo, rosa, morado, verde, gris o naranja. La vista previa se actualiza y la selección se guarda en el perfil. Desde **Configuración → Cuenta** se pueden actualizar el nombre y datos de contacto, correo y contraseña. La respuesta a la pregunta de desafío se verifica en la Edge Function antes de cambiar o restablecer la contraseña; el enlace de recuperación se solicita desde el formulario de inicio de sesión. Desde el mismo panel se puede solicitar la eliminación permanente de una cuenta con confirmación explícita, motivo, sugerencia de mejora y respuesta de desafío; el feedback se guarda antes del borrado y sin el identificador de la cuenta. Un cambio de correo puede requerir confirmación de Supabase. El @usuario solo se puede cambiar cada 30 días; el límite se valida en una función SQL para que no pueda eludirse desde el navegador. **Configuración → Idioma** presenta cada idioma como una opción independiente y **Ajustes** incluye el control de brillo.

### Ejecutar en local

1. Abre una terminal en la carpeta raíz del proyecto.
2. Inicia un servidor HTTP estático:

   ```powershell
   python -m http.server 5173
   ```

   Si el comando `python` no está disponible en Windows, prueba:

   ```powershell
   py -m http.server 5173
   ```

3. Abre [http://localhost:5173/](http://localhost:5173/) en el navegador.
4. Para detener el servidor, vuelve a la terminal y presiona `Ctrl+C`.

El registro comprueba que `@usuario` esté disponible y lo guarda normalizado en el perfil. Para iniciar sesión se usa el correo y la contraseña. Si Supabase no devuelve una sesión tras el registro, revisa que **Confirm email** esté desactivado y que hayas aplicado el esquema SQL actualizado.

### Publicar en la nube

1. Publica los archivos estáticos del proyecto en un hosting compatible, como GitHub Pages, Netlify o Vercel.
2. Configura `supabase-config.js` con la URL y la clave publicable del proyecto Supabase correspondiente.
3. En **Authentication → URL Configuration**, establece la URL HTTPS publicada como **Site URL** y agrégala a **Redirect URLs**.
4. Comprueba que el esquema SQL actualizado esté aplicado y que **Confirm email** esté desactivado en el proveedor Email.
5. Abre la URL HTTPS y prueba el registro, la comprobación de `@usuario` y el inicio de sesión.

## Guía Rápida de Uso

1. Abre la aplicación por `localhost` o por su URL HTTPS publicada.
2. Selecciona **Crear perfil**, elige Usuario, Comunidad o Empresa, indica tu nombre (o el nombre de la comunidad), `@usuario`, correo, contraseña y una pregunta de desafío con su respuesta. El identificador admite letras `a-z`, números, punto, guion y guion bajo; se guarda en minúsculas, sin espacios y sin el prefijo `@`.
3. Si el `@usuario` está ocupado o el correo ya está registrado, el formulario lo indicará claramente. Al completar el registro con **Confirm email** desactivado, la sesión se inicia automáticamente. Para accesos posteriores, usa el correo y la contraseña.
4. Usa la navegación principal:
   - **Pulso de marcas:** consulta los indicadores generales y el desempeño por empresa.
   - **Registro y comentarios:** las cuentas personales con sesión iniciada pueden publicar una reseña con empresa, categoría, comentario y puntuación de 1 a 5 estrellas. También pueden buscar, filtrar y eliminar sus propias opiniones.
   - **Empresas:** explora perfiles y reseñas. Solo las cuentas Empresa ven el termómetro de compra, el simulador guiado y el Resumen Ejecutivo con botón para copiar el diagnóstico.
   - **Comparador:** solo para Empresa. Contrasta puntuación, volumen de reseñas y los cuatro drivers, con radar, ganadores por categoría, ventajas, desventajas, posibles desventajas y un plan ejecutivo de validación competitiva a 30 días.
   - **Encuestas:** Usuario y Comunidad pueden votar en encuestas comunitarias y de empresas; los resultados y porcentajes se actualizan en tiempo real. Comunidad puede además crear encuestas para la comunidad, con una pregunta y de 2 a 5 opciones distintas. Estas cierran a los siete días, muestran una cuenta regresiva y el creador puede borrarlas.
   - **Mi empresa:** las cuentas de empresa consultan indicadores, reseñas y encuestas, y pueden escoger un icono de logo por categoría, cargar una imagen y guardar uno de nueve colores de fondo.
5. En **Configuración → Notificaciones**, consulta el historial de alertas críticas de tu empresa aunque el permiso del navegador esté pendiente o denegado. Puedes autorizar notificaciones del navegador y limpiar el historial desde el mismo panel.
6. En **Configuración → Cuenta**, actualiza los datos personales, las credenciales o el @usuario cuando el plazo de 30 días lo permita. Si una cuenta antigua no tiene pregunta de desafío, puede configurarla desde esa sección. Para recuperar una contraseña olvidada, solicita el enlace desde **Olvidé mi contraseña** y responde la pregunta de desafío al establecer la nueva. Desde Cuenta también se puede solicitar la eliminación del perfil. En **Idioma**, selecciona una de las pastillas; en **Ajustes**, cambia el tema y ajusta el brillo. Usa **Cerrar sesión** para salir.
