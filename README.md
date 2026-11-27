# Página fitness

Proyecto en construcción con Angular 21, npm workspaces y SSR.

Requisitos: Node.js 24.15.0 o posterior y npm 11 o posterior.

```powershell
npm install
npm run build:data
npm run build:calc
npm --workspace packages/exercise-data test
npm --workspace packages/fitness-calculators test
npm run start:web
npm run test:web
npm run build:web
npm run check:publish
npm run build:prod
```

La aplicación incluye rutinas, calculadoras, una guía y plantillas legales. La publicidad está desactivada por defecto.
La portada permite filtrar las rutinas por lugar, nivel y grupo muscular; el nivel se comparte con las fichas de rutina. La duración es flexible porque cada persona elige qué ejercicios realizar. La interfaz utiliza Tailwind CSS y los iconos de Lucide Angular; las fuentes se sirven localmente.
El paquete `packages/exercise-data` contiene 17 grupos musculares; consulta su README para conocer las reglas y limitaciones.

El mapa vive en `apps/web/src/app/features/body-map/`. Las zonas interactivas de cada vista están en `body-front.svg.ts` y `body-back.svg.ts`; sus identificadores se corresponden con `svgRegionId` del catálogo. Cada región agrupa ambos lados en un único enlace y la lista ofrece una alternativa para zonas pequeñas. La ilustración anatómica de OpenStax, Tomáš Kebert y umimeto.org procede de [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Muscles_front_and_back.svg) bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); se presenta dividida en dos vistas con zonas interactivas superpuestas. Los tests comparan las regiones con los datos y el build comprueba los enlaces y fichas prerenderizados.

La página de inicio prerenderizada muestra el frente y la espalda simultáneamente; los antiguos parámetros `?vista=` ya no cambian la vista. La lista de los 17 enlaces también funciona sin JavaScript. Las rutas desconocidas se resuelven como 404 mediante SSR.

Las rutas `/musculo/<slug>` y `/musculo/<slug>/gimnasio` muestran una modalidad cada una; `/ejercicio/<slug>` contiene la ficha detallada. Hay al menos seis ejercicios por grupo y modalidad, aunque cada nivel filtra por dificultad técnica. El nivel intermedio se prerenderiza y los datos guardados se aplican después de hidratar. Las opciones de niveles superiores reservan su espacio sin mostrar el ejercicio antes de seleccionarlo; la página se desplaza normalmente, sin listas con scroll interno. El build comprueba los 34 recorridos de rutina y los 204 de ejercicio a partir del catálogo.

Algunos ejercicios incluyen dos ilustraciones locales de [Workout Guide](https://github.com/bryllim/workout-guide), creadas por [Bryl Lim](https://bryllim.com), con imágenes parcialmente derivadas de [Everkinetic](https://github.com/everkinetic/data), bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Otras proceden de [Open Exercise Illustrations](https://github.com/hitmanrepo/open-exercise-illustrations), CC0: son generadas con IA y no han sido revisadas por profesionales. El catálogo de correspondencias está en `apps/web/src/app/features/exercise/exercise-images.ts` y los créditos detallados, fuentes originales y cambios de Workout Guide están en `apps/web/public/exercise-images/attribution.json`. Las imágenes son orientativas y no sustituyen los pasos; las fichas sin una ilustración correspondiente conservan sus instrucciones. Se mantienen los slugs históricos de los ejercicios con botellas y mochilas para no romper enlaces ni progreso guardado, aunque ahora utilizan mancuernas.

El curl con banda, el press de pecho con banda y el press de pecho con mancuernas en el suelo incluyen imágenes PNG con fondo transparente generadas con IA, inspiradas en las ilustraciones de Bryl Lim para Workout Guide y distribuidas bajo CC BY-SA 4.0. No han sido revisadas por profesionales y pueden contener errores; las instrucciones escritas son la referencia. Para el press con mancuernas también se utilizaron como referencia de las posiciones las imágenes CC0 de Open Exercise Illustrations.

Las imágenes de `apps/web/public/exercise-everkinetic` son adaptaciones de Everkinetic (CC BY-SA 4.0): se han invertido los colores y centrado en un lienzo cuadrado. Fuentes: [extensión unilateral de tríceps](https://github.com/everkinetic/data/tree/main/src/exercises/0166), [extensión de tríceps en máquina](https://github.com/everkinetic/data/tree/main/src/exercises/0210), [curl predicador con mancuerna](https://github.com/everkinetic/data/tree/main/src/exercises/0237) y [curl inverso con mancuernas](https://github.com/everkinetic/data/tree/main/src/exercises/0257).

El nivel, los favoritos y el progreso se guardan en `localStorage` bajo `pf:v1:state`, sincronizado entre pestañas; si los datos son inválidos se vuelve al estado inicial. El nivel guardado por la entrega anterior se conserva cuando todavía no existe el nuevo esquema. `/mis-rutinas` se prerenderiza vacío y con `noindex`. Los datos no se envían a ningún servidor y pueden perderse al borrar el almacenamiento del navegador. La rutina ofrece temporizadores e impresión con pasos y aviso médico.

Las cuatro calculadoras viven en `packages/fitness-calculators` y la interfaz en `apps/web/src/app/features/tools`. Sus rutas se derivan del catálogo tipado; los formularios se prerenderizan vacíos y los datos introducidos no se guardan ni se envían. Consulta el README del paquete para conocer las fórmulas, los límites y los tests. Las estimaciones no sustituyen una valoración profesional.

## Legal y publicación

**Los textos son plantillas y deben revisarse por un profesional antes de publicar.** No representan asesoramiento jurídico ni garantizan el cumplimiento. `apps/web/src/app/core/legal-config.ts` contiene marcadores deliberadamente falsos para titular, NIF/CIF, domicilio, correo y fechas de actualización de cada página. Sustitúyelos por los datos reales. Define también la base legal de atención de consultas y los plazos reales de conservación del correo y los registros del servidor; sus valores iniciales también son marcadores. Comprueba con el profesional si corresponden datos adicionales, como información registral o profesional, y verifica las obligaciones aplicables al titular concreto.

El catálogo tipado de guías está en `apps/web/src/app/features/guides/guide-data.ts`. Las seis guías llevan la fecha solicitada, `2026-11-25`; antes de publicar, revisa la fecha de cada una y cámbiala si la publicación real ocurre otro día. `check:publish` recuerda esta revisión para todas las guías, incluso cuando hay otros errores. Solo añade una fecha de modificación cuando exista una modificación real.

`npm run build:web` sigue permitiendo compilar y revisar los marcadores en desarrollo. `npm run check:publish` falla si faltan el dominio público, los datos legales o las fechas reales; con anuncios activados también exige ID de editor, CMP configurada, todos los IDs de espacio numéricos y su línea activa en `ads.txt`. `npm run build:prod` ejecuta esa comprobación antes del build. Superarla no verifica la titularidad, la certificación de la CMP, la corrección jurídica ni las fechas de publicación: confirma estos puntos manualmente.

### Inventario de almacenamiento y terceros

| Elemento | Finalidad y datos | Duración y situación |
| --- | --- | --- |
| `localStorage`: `pf:v1:state` | Nivel, identificadores de rutinas favoritas y ejercicios marcados como hechos; se conserva en el navegador. | Sin vencimiento automático; hasta que el usuario o navegador borre los datos del sitio. |
| `localStorage`: `fitness.level.v1` | Nivel guardado por versiones anteriores; solo se lee si no existe `pf:v1:state`. | Permanece hasta su borrado por el usuario o navegador; no se escribe desde el servicio actual. |
| Cookies propias | Ninguna configurada. | No aplica. |
| CMP externa | Si se conecta al activar publicidad, puede guardar preferencias mediante cookies u otras tecnologías. | Proveedor, claves y duración pendientes de elegir y verificar. |
| Google AdSense | Si se activa la publicidad y la decisión TCF permite la solicitud, Google puede usar cookies u otras tecnologías publicitarias. | Nombres, duración y tratamiento efectivos pendientes de verificar con Google y la CMP. |

No hay analítica ni otras integraciones de terceros configuradas en la web. Las calculadoras operan en el navegador y no guardan ni envían sus entradas. El correo que alguien decida enviar se tratará mediante el servicio de correo elegido; el alojamiento puede registrar datos técnicos de acceso. Los proveedores, registros y plazos reales de correo y alojamiento **no están verificados** y deben completarse antes de publicar. La política de privacidad y la de cookies describen estas mismas condiciones; actualizar ambas y esta tabla si cambia la implementación.

## SEO y dominio

Antes de publicar, edita `SITE_URL` y `SITE_NAME` en `apps/web/src/app/core/site-config.ts`. `SITE_URL` debe ser el origen público absoluto sin barra final ni ruta; `https://example.com` es únicamente un marcador. Mantén una marca corta para que los títulos sigan siendo descriptivos y no excedan 60 caracteres. Después ejecuta `npm run build:web`: el prerender y los scripts generan los canonical, metadatos, `sitemap.xml` y `robots.txt` con la misma configuración.

`apps/web/src/app/core/seo-routes.ts` define las rutas publicadas y si son indexables, a partir de los catálogos de datos y herramientas. Las páginas usan `SeoService` para generar los metadatos y JSON-LD en SSR; los tests comprueban títulos, descripciones, enlaces, encabezados, canonical y contenido del sitemap. Las URL no llevan barra final salvo la raíz y los parámetros de consulta no forman parte del canonical.

Los scripts de inicio, test y build generan `groups.generated.ts` con los datos mínimos del mapa desde el paquete compilado. No se edita a mano; utiliza los comandos npm indicados arriba para regenerarlo. La portada también usa el servicio de almacenamiento para compartir el nivel seleccionado con las rutinas; ese servicio carga el catálogo completo para validar los datos guardados.

La tarjeta social `apps/web/public/social-card.svg` es provisional y debe reemplazarse por la marca definitiva antes del despliegue. `/mis-rutinas` lleva `noindex, follow` y se excluye del sitemap; `robots.txt` no bloquea su rastreo para que se pueda leer el `noindex`.

## Publicidad y consentimiento: preparación

Los anuncios están desactivados por defecto. `apps/web/src/app/core/ads-config.ts` contiene `ADS_ENABLED`, `ADSENSE_PUBLISHER_ID`, `AD_SLOTS`, `CONSENT_PROVIDER` y `OPEN_TCF_PREFERENCES`. Los IDs son marcadores, el proveedor es `none` y no hay CMP conectada. Con esta configuración no se cargan scripts de Google, no se muestran huecos ni etiquetas publicitarias y el HTML prerenderizado no incluye anuncios. Los componentes vacíos no dejan márgenes ni relleno.

El puerto `ConsentService` expone una señal de estado de solo lectura y `openPreferences()`. El proveedor `dev-stub` permite simular estados con `setDevState()` solo en desarrollo y **nunca** autoriza una carga real. `tcf` escucha `__tcfapi('addEventListener', 2, ...)`, sin usar `getTCData`, y el enlace del pie aparece cuando la API y el método de preferencias están disponibles. No se crea un banner propio ni se añade analítica. `analytics_storage` permanece denegado.

La autorización es deliberadamente conservadora: se exige una respuesta TCF válida para GDPR, Google (proveedor 755) divulgado y con consentimiento, consentimiento para las finalidades 1, 3 y 4 y base permitida para 2, 7, 9 y 10, respetando las restricciones del editor. Si faltan datos, la API o la respuesta, se rechaza; si la CMP no responde en un segundo, se rechaza hasta que llegue una decisión válida. `partial` tampoco permite cargar anuncios. Por ahora se bloquean igualmente las solicitudes cuando la CMP indica que GDPR no se aplica; admitir otros escenarios requiere diseñar y verificar expresamente su tratamiento. No se comprueba automáticamente que una CMP esté certificada.

Para una integración futura, antes de activar publicidad:

1. Publica el dominio, da de alta y verifica el sitio en AdSense y elige una [CMP certificada por Google](https://support.google.com/adsense/answer/13554116?hl=es) compatible con TCF. Configura su mensaje, Google como proveedor y las finalidades necesarias; verifica las instrucciones y obligaciones aplicables al sitio.
2. Sustituye el ID y los IDs de `AD_SLOTS` por los reales. Selecciona `CONSENT_PROVIDER = 'tcf'` y conecta `OPEN_TCF_PREFERENCES` al método **documentado por la CMP elegida** para abrir sus preferencias. No existe un comando TCF estándar para abrirlas. Google Privacy & messaging ofrece `googlefc.showRevocationMessage()`, pero borra la decisión anterior antes de mostrar el mensaje; evalúa esa consecuencia antes de usarlo.
3. La CMP requiere su propio código en `apps/web/src/index.html`, dentro de `<head>` y antes de cualquier etiqueta de Google que pueda cargar publicidad. Su URL, atributos y código de inicialización dependen de la CMP y aún no están elegidos. Como referencia de ubicación, **esto no es código funcional ni debe copiarse tal cual**:

   ```html
   <!-- Aquí: inicialización local de Consent Mode con todos los valores denied -->
   <!-- Aquí: <script src="URL-PROPORCIONADA-POR-LA-CMP"></script> y su stub oficial, según su documentación -->
   <!-- No colocar aquí el script de AdSense: lo cargará únicamente el servicio protegido -->
   ```

   La integración definitiva debe condicionar también el bootstrap y la CMP a `ADS_ENABLED`: no añadas un script de CMP incondicional a `index.html`. Si la CMP o su código pueden cargar un tag de Google antes de que Angular se hidrate, establece primero en el navegador los valores `denied` para `ad_storage`, `ad_user_data`, `ad_personalization` y `analytics_storage`, y marca `window.__fitnessConsentDefaultSet = true` tras establecerlos para que el servicio no repita el default. Usa la cola `dataLayer`/`gtag` documentada por Google. El stub TCF de la CMP debe estar disponible antes de la inicialización de Angular; verifica el orden real con la documentación de la CMP elegida y las herramientas del navegador.
4. En `apps/web/public/ads.txt`, sustituye `pub-XXXXXXXXXXXXXXXX` por el identificador real `pub-...` (sin el prefijo `ca-`) y quita el `#` inicial. Tras reconstruir, comprueba que el archivo se sirve en `https://TU-DOMINIO/ads.txt`. Mientras no haya ID real la línea permanece comentada.
5. Solo después de comprobar el flujo real, cambia `ADS_ENABLED` a `true` y reconstruye. Sin ID válido, proveedor TCF y callback de preferencias configurado, la validación bloquea el cargador; el aviso de configuración se escribe en consola solo en desarrollo. En producción, cada ID de espacio debe ser numérico; uno inválido se rechaza y se comunica en consola.

Los espacios están en la portada, tras los ejercicios de las rutinas, tras los pasos de las fichas, entre el contenido editorial y las preguntas frecuentes de cada herramienta y entre secciones de las guías. Hay uno por página y ninguno en los índices excluidos, las páginas legales, `/mis-rutinas`, errores o impresión. Con `dev-stub`, anuncios habilitados y consentimiento simulado, el modo de desarrollo muestra una vista previa claramente identificada, sin cargar AdSense.

Los espacios se activan al aproximarse a la pantalla mediante `IntersectionObserver`; si el navegador no lo admite, se activan directamente. Tras activarse se reserva una altura mínima por formato en un contenedor independiente del anuncio. La reserva **no se colapsa**, incluso si AdSense oculta un bloque sin rellenar: así no se produce un salto por ese colapso, a costa de conservar el hueco hasta salir de la página. Al retirar el consentimiento se elimina el espacio; si vuelve a concederse, se necesita una nueva instancia al navegar o recargar para solicitar otro anuncio. La inserción diferida de la reserva y el tamaño final elegido por AdSense pueden causar desplazamientos; deben medirse en navegadores y dispositivos reales antes de activar. La impresión oculta todo el componente. Véase [cómo trata Google los bloques sin rellenar](https://support.google.com/adsense/answer/10762946?hl=es).

Consent Mode v2 se inicializa con valores denegados antes de que el cargador de esta aplicación pueda insertar AdSense y se actualiza al recibir decisiones de la CMP. La protección de carga depende además de TCF y de la comprobación explícita de consentimiento; no se ha verificado que `adsbygoogle.js` interprete directamente Consent Mode igual que Google tag. Un script ya descargado no puede deshacerse al retirar el consentimiento: se actualizan las señales y se bloquean nuevas cargas, pero el comportamiento posterior de un anuncio activo deberá verificarse con la CMP y AdSense antes del lanzamiento. La integración concreta, el código de la CMP y su certificación siguen pendientes de selección.

### Pendiente de verificar antes de activar

- **CMP de terceros:** el comportamiento implementado carga AdSense solo después de recibir consentimiento que satisfaga la comprobación TCF. Comprueba con la CMP elegida su código de inicialización, la apertura de preferencias y el flujo real de aceptación y retirada.
- **CMP de Google (Privacy & messaging):** el mensaje podría depender del código de AdSense. **No está verificado** si eso ocurre en la configuración concreta del sitio; si fuera así, habría que revisar la regla actual de carga posterior al consentimiento y su integración segura antes de implementarla. No se ha conectado este modo.

Lista de comprobación: dominio y sitio verificados; publisher y espacios reales; `ads.txt` activo y accesible; CMP certificada y preferencias probadas; valores denegados antes de tags; retirada probada; impresión, colocación y estabilidad visual comprobadas en móvil; `ADS_ENABLED` activado únicamente tras completar estas verificaciones.

Referencias: [API TCF del IAB](https://github.com/InteractiveAdvertisingBureau/GDPR-Transparency-and-Consent-Framework/blob/master/TCFv2/IAB%20Tech%20Lab%20-%20CMP%20API%20v2.md), [AdSense y TCF](https://support.google.com/adsense/answer/9804260?hl=es), [Consent Mode](https://developers.google.com/tag-platform/security/guides/consent) y [API de Privacy & messaging](https://developers.google.com/funding-choices/fc-api-docs).

Para comprobar la versión SSR de producción en local tras `npm run build:web`:

```powershell
$env:NG_ALLOWED_HOSTS = 'localhost'
npm --workspace apps/web run serve:ssr:web
```

Visita `http://localhost:4000`. En producción, configura `NG_ALLOWED_HOSTS` con los dominios reales permitidos y conserva el servidor SSR para las rutas no prerenderizadas.
#   w e b _ r u t i n a s  
 