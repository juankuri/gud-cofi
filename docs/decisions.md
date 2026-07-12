# Decisiones — Preparación del repositorio GUD COFI

> Última actualización: 2026-07-12.

## Eliminación de `bussines/`

La carpeta `bussines/Gud Cofi/` (exports de Notion: brief, buyer persona, discovery, menú JSON, checklists de contenido y entrega vacíos) fue eliminada una vez migrada su información a `docs/discovery.md`, `docs/buyer-persona.md`, `docs/product-brief.md` y `src/content/menu.json`. La carpeta ya estaba excluida de git (`.gitignore`), por lo que su eliminación no afecta el historial. Los dos checklists (`checklist_contenido`, `checklist_entrega`) eran plantillas vacías sin contenido específico de GUD COFI — no se migró nada de ellos porque no tenían datos.

## Infraestructura conservada

- `demos/` (panaderia, psicologia, taqueria, tonalli) y `scripts/use-demo.sh` + `scripts/content-defaults/` se conservan en disco como mecanismo genérico reutilizable del kit. Ya estaban excluidos de git en este repo (`.gitignore`), lo cual indica que la intención previa era mantenerlos como scaffolding de referencia local sin que formen parte del historial del repo de entrega al cliente. No se modifica ese comportamiento.
- `src/core/`, `src/themes/`, `src/types/`, `src/pages/index.astro` se confirmaron 100% genéricos (sin nombres ni contenido de ningún negocio anterior) y se conservan sin cambios.
- El mecanismo `project/manifest.ts` + `project/content/*` + `project/assets/*` se conserva como forma de configuración por cliente; su contenido se reemplaza por datos reales de GUD COFI (ver commit correspondiente), no se elimina el mecanismo.

## Normalización de `menu.json` — sufijo "GD"

En la fuente original (`bussines/Gud Cofi/menu json ...md`), ~35 nombres de producto en "Bebidas Frías" y "Frappés" tenían el sufijo literal `" GD"` (ej. "Americano GD", "Frappé de Oreo GD"). Se decidió tratarlo como artefacto de exportación (no como parte del nombre público del producto) y removerlo al normalizar `src/content/menu.json`. Esta decisión queda documentada aquí y anotada como nota dentro del propio `menu.json` por si debe revertirse tras validar con el cliente.

## Sin campo `featured`/destacado en el menú

La fuente de datos no contiene ningún indicador de qué producto es insignia, popular o recomendado. `buyer-persona.md` señala explícitamente "¿Cuál es la bebida insignia real?" como pregunta pendiente de validar. Por eso `src/content/menu.json` no incluye ningún campo `featured` ni `badge` inventado — se deja como decisión de producto pendiente para cuando el cliente confirme sus productos insignia.

## Contenido placeholder de Tonalli removido de `project/`

`project/manifest.ts` y `project/content/*.json` tenían cargado el demo Tonalli (café ficticio): nombre "Tonalli", teléfono/WhatsApp placeholder (`5213300000000`), dirección de Guadalajara, redes sociales apuntando a `instagram.com/demo`, menú de café genérico, y entradas de galería marcadas `[DEMO]`. Todo esto se reemplazó con los datos reales confirmados de GUD COFI. Los campos sin dato confirmado (WhatsApp, email, horario exacto, identidad visual) se dejaron vacíos u omitidos — no se inventó información.

## Renombrado de `package.json`

`name` se cambió de `freel-dev-kit` (branding genérico de la plantilla) a `gud-cofi`, ya que este repo es ahora el repositorio de entrega específico del cliente GUD COFI, sin remote a la plantilla original.

## `handoff.md` y `README.md` actualizados

Ambos documentos tenían referencias desactualizadas (demo activo incorrecto, historial de commits que ya no existe). Se actualizaron para reflejar el estado real del repositorio y señalar `docs/` como las nuevas fuentes de verdad del proyecto, en lugar de eliminarlos.

## Conflictos de datos pendientes de validar antes del MVP

Detectados al comparar `Discovery` contra `menu json` en la carpeta original de negocio (documentados con detalle en [discovery.md](./discovery.md)):

- **Horario:** tabla día-por-día (Discovery) vs. string único sin distinción de domingo (menu.json).
- **Dirección:** versión completa de 6 líneas (Discovery) vs. versión corta con artefacto "LATAM" (menu.json).
- **Rating:** 4.9★ sin conteo (Discovery) vs. 5.0★/2 reseñas (menu.json).
- **Rango de edad del público objetivo:** 20–40 años (Discovery) vs. 22–35 años, marcado como hipótesis (buyer-persona.md).
- **WhatsApp y email:** sin confirmar en ninguna fuente.
- **Identidad visual:** logo y colores de marca mencionados como existentes pero no incluidos en ningún archivo.

Ninguno de estos conflictos se resolvió arbitrariamente — quedan marcados como "Pendiente de validar" en `docs/discovery.md` y deben confirmarse con el cliente antes de avanzar al diseño final del MVP.
