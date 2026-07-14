# Decisiones — Preparación del repositorio GUD COFI

> Última actualización: 2026-07-12.

## Eliminación de `bussines/`

La carpeta `bussines/Gud Cofi/` (exports de Notion: brief, buyer persona, discovery, menú JSON, checklists de contenido y entrega vacíos) fue eliminada una vez migrada su información a `docs/discovery.md`, `docs/buyer-persona.md`, `docs/product-brief.md` y el menú normalizado. La carpeta ya estaba excluida de git (`.gitignore`), por lo que su eliminación no afecta el historial. Los dos checklists (`checklist_contenido`, `checklist_entrega`) eran plantillas vacías sin contenido específico de GUD COFI — no se migró nada de ellos porque no tenían datos.

## `project/content/products.json` como única fuente del menú

Inicialmente se creó `src/content/menu.json` como snapshot estructurado del menú normalizado, en paralelo a `project/content/products.json` (el mecanismo real que consume `ProductMenu.astro`). El cliente confirmó que `project/` debe ser la única fuente de verdad para mantener consistencia con el resto del mecanismo de contenido por cliente. Se eliminó `src/content/menu.json` y `project/content/products.json` queda como el único lugar donde vive el menú.

## Infraestructura conservada

- `demos/` (panaderia, psicologia, taqueria, tonalli) y `scripts/use-demo.sh` + `scripts/content-defaults/` se conservan en disco como mecanismo genérico reutilizable del kit. Ya estaban excluidos de git en este repo (`.gitignore`), lo cual indica que la intención previa era mantenerlos como scaffolding de referencia local sin que formen parte del historial del repo de entrega al cliente. No se modifica ese comportamiento.
- `src/core/`, `src/themes/`, `src/types/`, `src/pages/index.astro` se confirmaron 100% genéricos (sin nombres ni contenido de ningún negocio anterior) y se conservan sin cambios.
- El mecanismo `project/manifest.ts` + `project/content/*` + `project/assets/*` se conserva como forma de configuración por cliente; su contenido se reemplaza por datos reales de GUD COFI (ver commit correspondiente), no se elimina el mecanismo.

## Normalización del menú — sufijo "GD"

En la fuente original (`bussines/Gud Cofi/menu json ...md`), ~35 nombres de producto en "Bebidas Frías" y "Frappés" tenían el sufijo literal `" GD"` (ej. "Americano GD", "Frappé de Oreo GD"). Se decidió tratarlo como artefacto de exportación (no como parte del nombre público del producto) y removerlo al normalizar `products.json`.

**Actualización 2026-07-12:** el cliente compartió capturas del listado real de GUD COFI en Uber Eats, y ahí los nombres también aparecen con el sufijo "GD" (ej. "Iced Taro Latte GD", "Malteada de Vainilla GD"). Esto sugiere que "GD" podría ser un tag propio de esa plataforma de delivery (posiblemente relacionado a tamaño o a la app), no necesariamente un error de exportación puntual. Se mantiene la decisión de **no mostrar el sufijo en el menú del sitio** (que representa el menú físico/general, no el listado de Uber Eats específicamente), pero queda anotado por si el cliente prefiere alinear el nombre público con el de la plataforma de delivery.

## Productos destacados — confirmados vía Uber Eats

El cliente compartió capturas de su listado en Uber Eats ("Artículos destacados" y "Los Favoritos"), lo cual resuelve la pregunta pendiente "¿cuál es la bebida insignia real?". Se marcaron como `featured: true` en `products.json` (nombres normalizados sin sufijo "GD"): Cappuccino, Cappuccino Especial (Caramelo), Mocaccino, Taro Latte, Iced Taro Latte, Malteada de Vainilla, Croissant. El ranking específico ("#1", "#2", "#3") que muestra Uber Eats es personalizado por su propio algoritmo (etiquetado "IA" en la captura, fotos generadas con IA) y no se trata como un orden fijo del negocio — todos los destacados llevan el mismo badge genérico "Favorito".

## Contenido placeholder de Tonalli removido de `project/`

`project/manifest.ts` y `project/content/*.json` tenían cargado el demo Tonalli (café ficticio): nombre "Tonalli", teléfono/WhatsApp placeholder (`5213300000000`), dirección de Guadalajara, redes sociales apuntando a `instagram.com/demo`, menú de café genérico, y entradas de galería marcadas `[DEMO]`. Todo esto se reemplazó con los datos reales confirmados de GUD COFI. Los campos sin dato confirmado (WhatsApp, email, horario exacto, identidad visual) se dejaron vacíos u omitidos — no se inventó información.

## Renombrado de `package.json`

`name` se cambió de `freel-dev-kit` (branding genérico de la plantilla) a `gud-cofi`, ya que este repo es ahora el repositorio de entrega específico del cliente GUD COFI, sin remote a la plantilla original.

## `handoff.md` y `README.md` actualizados

Ambos documentos tenían referencias desactualizadas (demo activo incorrecto, historial de commits que ya no existe). Se actualizaron para reflejar el estado real del repositorio y señalar `docs/` como las nuevas fuentes de verdad del proyecto, en lugar de eliminarlos.

## Conflictos de datos — resueltos por el cliente el 2026-07-12

Los siguientes conflictos, detectados al comparar `Discovery` contra `menu json` en la carpeta original de negocio, fueron validados directamente por el cliente (capturas de Google Maps y confirmación verbal) y ya **no** están pendientes:

- **Horario:** confirmado — tabla día-por-día de Discovery es correcta (Lunes a sábado 8:00 AM–10:00 PM, domingo 4:00 PM–10:00 PM). El string de `menu.json` era un dato desactualizado.
- **Dirección:** confirmada — versión completa de Discovery es correcta (el cliente la validó por haber ido en persona). La versión corta de `menu.json` queda descartada.
- **Rating:** confirmado — 4.9★, 15 reseñas, ticket $100–200 (captura de Google Maps). El dato de `menu.json` (5.0★/2 reseñas) era desactualizado.
- **Rango de edad del público objetivo:** confirmado — 21–35 años. Reemplaza tanto el 20–40 de Discovery como el 22–35 hipotético de buyer-persona.md.

## Decisión de CTAs — WhatsApp descartado, Uber Eats confirmado

Se confirmó (capturas de Google Maps + Instagram) que **no existe un canal de WhatsApp diferenciado** — solo aparece el teléfono. Antes de este hallazgo, `contact.whatsapp.number` usaba el teléfono como mejor suposición disponible; mantener eso como CTA activo tendría riesgo real de fallar silenciosamente si ese número no recibe WhatsApp.

Decisión: **no usar `cta.type: 'whatsapp'`** en el manifest hasta que se confirme un canal de WhatsApp real. El CTA primario del manifest se mantiene como "Cómo llegar" → Google Maps (ya así desde la sesión anterior), que es el CTA principal que pide `docs/product-brief.md`.

El campo `contact.whatsapp.number` sigue siendo obligatorio por el tipo `ContactInfo` (`src/types/business.ts`) y no se puede omitir sin cambiar el tipo — se deja con el teléfono como valor, pero **no está conectado a ningún botón activo hoy** (`cta.primary.type` es `'link'`, no `'whatsapp'`), así que no genera un CTA roto.

Con la URL de Uber Eats confirmada (`https://www.ubereats.com/mx/store/gud-cofi/yTd7EVX5X_G8DBoyHe3kKA`), la acción "Pedir a domicilio" del brief debe apuntar ahí en vez de a WhatsApp.

## Arquitectura pendiente: soporte para múltiples CTAs

`docs/product-brief.md` pide 5 acciones (Cómo llegar, Pedir a domicilio, Llamar, Ver Instagram, Compartir menú), pero el esquema actual (`ProjectManifest.cta`) solo admite **un** CTA primario (`src/types/manifest.ts`: `cta: { primary: CTAConfig }`). `Contact.astro` hoy solo renderiza ese único botón (vía `WhatsAppCTA.astro`, que a pesar del nombre ya es genérico) más información estática de teléfono/dirección — no hay soporte para una lista de acciones.

Esto es una decisión de diseño de interfaz, fuera del alcance de esta sesión de preparación. Queda como insumo confirmado para la siguiente sesión: los 5 CTAs y sus destinos ya están resueltos con datos reales —
- Cómo llegar → `location.googleMapsUrl`
- Pedir a domicilio → Uber Eats: `https://www.ubereats.com/mx/store/gud-cofi/yTd7EVX5X_G8DBoyHe3kKA`
- Llamar → `tel:+529382555879`
- Ver Instagram → `social.instagram`
- Compartir menú → sin destino externo, requiere Web Share API o "copiar enlace" (decisión de implementación, no de datos)

— y solo falta decidir si se extiende `CTAConfig`/`ProjectManifest` a una lista de CTAs (cambio de tipo, afecta al kit genérico) o si `Contact.astro` arma esa lista internamente a partir de los campos que ya existen en el manifest (`location`, `contact`, `social`) sin tocar el schema. La segunda opción es más DRY/SOLID (no infla el tipo genérico por un caso de uso) y se alinea con que el kit todavía es v1.

## Tipografía de marca — decisión técnica (fuente aún sin elegir)

El style guide generado a partir de redes sociales (fuente externa a este repo) sugiere Poppins/Montserrat para títulos y Roboto para cuerpo, pero **estas son candidatas inferidas visualmente, no un dato confirmado** — el propio documento las marca como "pendiente de validar". La familia tipográfica final sigue sin decidirse.

**Decisión técnica ya tomada, independiente de qué fuente se elija:** si se adopta una tipografía custom, se autohospedará como archivos `.woff2` estáticos (en `project/assets/fonts/`, consistente con "assets se editan por cliente"), **no** vía Google Fonts CDN (agrega una petición de red externa en cada carga, rompe el enfoque de sitio estático autocontenido) ni vía paquete npm tipo `@fontsource/*` (agrega una dependencia real que la regla "no agregar dependencias salvo que sea necesario" no justifica, cuando autohospedar manualmente resuelve lo mismo sin paquete). Esto es compatible con el propio `CLAUDE.md`, que ya preveía esta opción ("Local font files can be added later").

El `@font-face` y el override de `--font-heading`/`--font-body` se aplicarán en un bloque específico de este proyecto (no en los 3 presets genéricos de `src/themes/`, que deben seguir sirviendo a futuros clientes con system fonts por defecto) — evita ensuciar infraestructura reutilizable por una decisión de un solo cliente.

## Sistema visual — alcance para v1

El style guide propuso un sistema de 11 tokens de color, 3 niveles de sombra por componente, radios distintos por elemento y librería de iconos externa. Se decidió **no** adoptar eso tal cual: para v1 se usan los 4 tokens ya existentes en `ThemeTokens` (`colorPrimary`, `colorAccent`, `colorBackground`, `colorText`) sobre el preset más cercano (a definir: `bold` o `artisanal`), escalando a más tokens/knobs después solo si se vuelve necesario. Esto respeta el principio del kit "look-and-feel es elección de preset, no un campo de manifest" evitando agregar un sistema de diseño paralelo por un solo cliente.

## Pendientes que siguen abiertos

- **Email:** sin confirmar.
- **Identidad visual:** logo incorporado (`project/assets/logo.svg`, referenciado en `manifest.ts` como `business.logo`). Paleta hexadecimal exacta y tipografía para `theme.tokens` siguen pendientes de definir.
- **WiFi para clientes**, historia del negocio, fecha de fundación, promociones permanentes: sin confirmar.
- **Dirty Chai:** confirmado como producto real (reseña de Google Maps) pero sin precio público — no se agrega a `products.json` hasta tener precio.
- **"Bocadillos, Aperitivos, Postres":** confirmado que **no existen** como categorías — ya no está pendiente, se descarta.

## Sesión de diseño/construcción del MVP (2026-07-12)

Con la preparación cerrada, esta sesión pasó de documentar a construir la interfaz real del tier `menu`. Decisiones tomadas:

### Preset `dark` — nuevo y reutilizable

Ningún preset existente (`professional`/`artisanal`/`bold`) tenía fondo oscuro. Se creó `src/themes/dark.css` como 4to preset genérico (agregado a `ThemePreset` en `src/types/theme.ts`), partiendo de la estructura de `bold.css` (sans-first) pero con radios moderados (10-14px) y sombra cálida en vez del brutalismo de `bold` o el serif/claro de `artisanal`. Queda disponible para futuros clientes, no es un hack local de GUD COFI. Los 4 colores (`colorPrimary/colorAccent/colorBackground/colorText`) son **valores aproximados** extraídos del screenshot compartido — `project/assets/logo.svg` resultó ser un trazo monocromático (solo `fill="#000000"`) sin información de color real, así que los hex exactos siguen pendientes de validación oficial.

Al conectar los tokens de color se encontró y corrigió un bug preexistente del kit: `colorBackground` se mapeaba a la variable CSS `--color-background`, que no existe (el CSS real usa `--color-bg`) — el override nunca aplicaba para ningún cliente. Se corrigió centralizando la lógica (antes duplicada en `BaseLayout.astro` y `MenuLayout.astro`) en `getThemeStyle()` (`src/core/utils/manifest.ts`) con una tabla explícita de excepciones de nombre.

### Tipografía autohospedada (Poppins, encabezados)

Se eligió Poppins (600/700) solo para encabezados; el cuerpo se queda en system sans para limitar la cantidad de pesos autohospedados. Mecanismo genérico agregado al kit: `ThemeTokens.fontHeading` (opcional) + `Fonts.astro`, que declara `@font-face` únicamente si el cliente define `fontHeading`, apuntando a una ruta fija por convención (`project/assets/fonts/heading-{600,700}.woff2`). Se descartó Google Fonts CDN (rompe el sitio estático autocontenido, agrega una petición externa) y paquetes `@fontsource/*` (dependencia npm innecesaria cuando autohospedar a mano resuelve lo mismo). Archivos reales descargados directamente del CDN de Google (subset `latin`, cubre acentos en español) y comprometidos en `project/assets/fonts/`.

### Extensión mínima del schema para multi-CTA

El brief pide 5 acciones pero el manifest solo soportaba un CTA (`cta.primary`). Se extendió de forma mínima y retrocompatible: `CTAConfig.type` gana `'share'`, `CTAConfig` gana `icon?`, `ProjectManifest.cta` gana `actions?: CTAConfig[]` (todos los demos siguen tipando sin cambios, todo es opcional). `SocialPlatform` gana plataformas de delivery genéricas (`ubereats`, `rappi`, `didi`) — útil para cualquier cliente de comida, no exclusivo de GUD COFI.

Se reemplazó `WhatsAppCTA.astro` (bug: siempre mostraba el ícono de WhatsApp aunque el CTA fuera de otro tipo) por `QuickActions.astro`, un renderer genérico que resuelve ícono y `href` según `type`/`icon`, incluyendo `'share'` vía Web Share API con fallback a copiar el enlace. Se usa en `Hero` (solo el CTA primario) y `Contact` (lista completa).

Se creó `MenuHeader.astro`: barra superior compacta (logo + nombre + badge de horario) con un menú hamburguesa de cero JS (checkbox + label) que despliega un panel con las 5 acciones. Se agregó como chrome estructural de `MenuLayout` (como `Footer`), no como entrada de `manifest.sections`.

`project/manifest.ts` ya tiene las 5 acciones resueltas con datos reales (Maps, Uber Eats, `tel:`, Instagram, compartir), usando constantes compartidas (`GOOGLE_MAPS_URL`, `UBER_EATS_URL`, etc.) para no repetir el mismo valor en `location`/`social`/`cta`.

### Menú plegable + buscador

`ProductMenu.astro` pasó de `<div>` siempre expandido a `<details>`/`<summary>` nativo por categoría (cero JS para abrir/cerrar, accesible por defecto), todas abiertas por defecto para no cambiar la vista inicial. Se agregó un buscador (`<input type="search">`) con JS vanilla que filtra productos por nombre en cada tecleo, fuerza abiertas las categorías con coincidencias, oculta las que no tienen ninguna, y muestra un mensaje de "sin resultados". `CategoryNav.astro` fuerza abierta la categoría destino al hacer clic, por si el usuario la había colapsado antes de saltar por ancla.

CategoryNav y MenuHeader son ambos `position: sticky; top: 0` en el tier menú — se ajustó `menu.css` para que CategoryNav se pegue debajo de la barra de MenuHeader (`--menu-header-h`) en vez de superponerse.

### Estado abierto/cerrado (`isOpenNow`)

Nuevo `src/core/utils/schedule.ts`: parser genérico de los patrones de texto libre que ya existían en varios `schedule.json` del kit (rangos de día en español, horas en 12h/24h), evaluado contra la hora real en `America/Merida` (Ciudad del Carmen) vía `Intl.DateTimeFormat`, no contra el reloj del navegador/servidor. Devuelve `null` (nunca una suposición) si no puede interpretar el horario — en ese caso `MenuHeader` simplemente no muestra el badge. Verificado contra la hora real al momento de implementar (domingo, dentro de la ventana confirmada 4pm-10pm) — el badge mostró "Abierto ahora" correctamente.

### Pendientes que quedan para después de esta sesión

- Validar los hex exactos de marca contra el archivo de logo/colores oficial del cliente (los tokens actuales son aproximados del screenshot).
- Confirmar si el sufijo "GD" del listado de Uber Eats debe reflejarse en el menú del sitio (ver sección anterior de esta misma decisión).
- Revisar accesibilidad y contraste del preset `dark` con herramientas dedicadas (se ajustó manualmente el contraste de `.btn--primary`/`.menu-item__badge`, pero no se corrió una auditoría automatizada).
- Probar el flujo completo en un dispositivo móvil real (esta sesión verificó en `pnpm dev` + inspección de HTML generado, no en un navegador real).

## Sesión de UI/UX — logo, imágenes de producto, rediseño del menú (2026-07-12)

Contexto confirmado por el cliente: el producto es un **menú para escanear con QR en la mesa del negocio** (dine-in, no delivery). Prioridad: que el comensal vea rápido, fácil, intuitivo, atractivo y alineado a marca para decidir qué pedir. Guías aplicadas: Jakob's law (patrones familiares de apps de comida), heurísticas de Nielsen (reconocer > recordar, minimalismo, visibilidad de estado), y WCAG (contraste AA, targets táctiles).

### Inversión del logo + mascota compacta

El `logo.svg` original era un knockout negro (marco negro + detalles faciales, con la taza y el wordmark como huecos transparentes) — invisible sobre el tema oscuro. Se reconstruyó con una **máscara SVG**: el arte negro original enmascara un rectángulo crema, así la taza + "GUD COFI" quedan en crema sobre fondo transparente, con ojos/boca/vapor recortados (se ven como el fondo oscuro). Verificado con render de Chrome headless.

Se agregó `project/assets/logo-mark.svg` — variante solo-taza (viewBox recortado a la mascota, sin wordmark) para espacios compactos. `BusinessIdentity` ganó un slot opcional `logoMark` (genérico: lockup completo + marca compacta es un setup común), que `MenuHeader` usa con fallback a `logo`. El header ya no duplica el wordmark junto al texto del nombre.

**Nota:** `project/assets/logo.svg` sigue siendo un trazo monocromático (el color crema `#EDE0C8` se horneó en la inversión, aproximado del brand). Pendiente validar contra la paleta oficial.

### Imágenes de producto (placeholders ilustrados)

El cliente indicó que las fotos reales están en su Instagram, que está detrás de login y no se puede extraer de forma confiable. Se decidió **no** usar fotos de IA ni scrapear. En su lugar se crearon 4 ilustraciones placeholder en la paleta de marca (`hot-drink`, `cold-drink`, `frappe`, `food` en `project/assets/products/`) — claramente decorativas, no fotos falsas — cableadas vía el campo `image` al producto destacado/base de cada categoría, cada uno con una descripción breve en la voz de marca. Para reemplazarlas con fotos reales, basta dejar los archivos en las mismas rutas.

### Rediseño del menú para escaneo rápido

`ProductMenu.astro`: los productos con `image` se renderizan como **tarjeta visual** (miniatura + nombre + descripción + precio, patrón familiar de apps de delivery); el resto como **filas compactas** escaneables. Precios y badges mantienen contraste AA en el tema oscuro. `FeaturedProducts` ("Los Favoritos") ganó borde para definición. Se modernizó el ícono de compartir (caja + flecha, el glyph móvil reconocible) que el cliente marcó como desactualizado.

### Correcciones de contenido de cara al cliente

- Se quitaron las notas internas de desarrollo (`"se removió el sufijo GD…"`) que se estaban **mostrando al comensal** en el menú — no eran contenido público. La razón sigue documentada aquí, no en el menú.
- Se retiró la sección `gallery` de `manifest.sections`: sin fotos reales de ambiente, los placeholders grises "Placeholder N" restaban en un menú de cara al cliente. Re-agregar cuando el cliente entregue fotos del local.

### Navegación del menú (ajuste tras feedback del cliente)

- **Barra sticky unificada** (búsqueda + chips de categoría): `CategoryNav` pasó de ser solo los chips a una barra-herramienta que combina el buscador (con lupa) y los chips, pegada bajo el `MenuHeader`. Se eligió **una sola barra** en vez de apilar 3 stickies (header + chips + buscador), que en un teléfono comerían demasiada pantalla. El JS de búsqueda se movió aquí; `ProductMenu` ya no tiene buscador propio.
- **Categorías colapsadas por defecto** (`<details>` sin `open`): el menú abre en forma compacta y escaneable; tocar la categoría o su chip la expande (el chip fuerza `open`). `scroll-margin-top` compensa el offset de la barra sticky al saltar por ancla.
- **Principales primero dentro de cada categoría**: orden estable que lleva los productos con imagen (destacados/base) al inicio de su categoría.
- Se reordenaron las secciones para que "Los Favoritos" quede antes de la barra, pegando la barra sticky al menú que controla.

### Pendientes de esta sesión

- Reemplazar los placeholders ilustrados con fotos reales de producto (del Instagram del cliente o sesión fotográfica).
- Re-incorporar `gallery` con fotos reales del local.
- Extender imágenes al resto de productos (esta sesión cubrió el destacado/base por categoría, como se acordó).

## Ajustes de prototipo para el cliente (2026-07-13)

Ronda de cambios pedidos por el cliente sobre la versión de menú:

- **Google Maps**: se reemplazó la URL larga por el enlace corto oficial (`maps.app.goo.gl/q5ti73Cbxj39VGfs9`), que sí resuelve a la ficha del negocio.
- **Placeholders de producto**: las 4 ilustraciones hechas a mano se descartaron (al cliente no le gustaron). Se reemplazaron por un placeholder simple con el ícono de café de Lucide (librería open-source) sobre un tile de marca — `project/assets/products/coffee.svg`. Todos los productos con imagen lo usan en esta versión.
- **Iconos**: el set de `QuickActions` pasó a iconos de trazo (Lucide/Tabler) para consistencia. "Pedir a domicilio" usa la motito de Tabler; se modernizó también compartir/mapa/instagram. Se eliminó el CTA "Llamar" del menú (el teléfono sigue como texto en Contacto).
- **Footer**: los links de texto se cambiaron por los logos de las apps (Instagram, Uber Eats — glifos de simple-icons).
- **Facebook removido** por completo a pedido del cliente (el enlace no funciona / no lo usan): se quitó de `manifest.social`, con lo que desaparece del footer y del `sameAs` de SchemaOrg.
- **Copy del hero**: tagline y descripción aprobados por el cliente ("Tu cafetería en Ciudad del Carmen" / "Te ofrecemos un lugar tranquilo y cálido…").
- **Trust**: se quitó el stat "Ticket promedio $100–200"; queda solo la calificación.
- **Dirección duplicada**: `ScheduleCard` ya no muestra la dirección (aparecía también en Contacto); la dirección vive solo en la sección Contacto. `ScheduleCard` quedó como card de solo horario.
- **Layout de card** (preferencia del cliente): imagen a la izquierda, nombre + precio en una fila con línea punteada (leader), descripción y badge debajo. El leader punteado se aplicó también a las filas simples para un menú uniforme.

### Versión 'fotos'
El cliente pidió una versión más visual con fotos reales para mostrarle, guardada aparte como 'fotos' (rama git). Ver esa rama para la variante con imágenes reales.

## Prototipo neutro para primer contacto (2026-07-13)

Se creó una variante neutral (rama `proposal/prototype`) para el primer acercamiento comercial con GUD COFI, previo a tener autorización explícita del negocio para usar su marca, información y menú reales. La versión personalizada completa se conserva por separado en la rama `gud-cofi/full-concept`, sin alterarse. La separación evita atribuir oficialmente el producto al negocio antes de esa autorización — ver [prototype.md](./prototype.md) para el detalle de qué se sustituyó.
