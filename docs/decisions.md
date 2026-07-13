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
