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

## Pendientes que siguen abiertos

- **WhatsApp:** el cliente indicó explícitamente que sigue pendiente de confirmar/definir.
- **Email:** sin confirmar.
- **Identidad visual:** logo incorporado (`project/assets/logo.svg`, referenciado en `manifest.ts` como `business.logo`). Paleta hexadecimal exacta para `theme.tokens` sigue pendiente de definir.
- **WiFi para clientes**, historia del negocio, fecha de fundación, promociones permanentes: sin confirmar.
- **"Bocadillos, Aperitivos, Postres" y "Dirty Chai"** mencionados en Discovery pero sin producto/precio concreto: sin confirmar.
