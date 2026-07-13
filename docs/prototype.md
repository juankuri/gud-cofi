# Prototipo demostrativo (rama `proposal/prototype`)

## Propósito

Versión neutra del producto para el primer contacto comercial con GUD COFI. Demuestra la arquitectura, el diseño responsive, la navegación por categorías, el buscador, los acordeones del menú y las acciones rápidas sin usar la identidad ni los datos reales del negocio antes de tener autorización explícita.

## Diferencias frente a la versión personalizada (`gud-cofi/full-concept`)

La arquitectura, componentes, temas y tipos no cambian. Solo se sustituyó la capa de contenido/config/assets (`project/manifest.ts`, `project/content/*.json`, `project/assets/`).

| Campo | Versión personalizada | Versión demo |
|---|---|---|
| Nombre | GUD COFI | CAFETERÍA |
| Logo / logoMark | `logo.svg` / `logo-mark.svg` (mascota + wordmark real) | `logo-demo.svg` (taza genérica, sin marca) |
| Tagline | "Tu cafetería en Ciudad del Carmen" | "Menú digital demostrativo" |
| Teléfono / WhatsApp | Número real del negocio | Placeholder `+52 000 000 0000` |
| Dirección | Dirección real confirmada | "Ubicación del negocio" |
| Google Maps | Enlace corto real a la ficha del negocio | Búsqueda genérica de Google Maps |
| Instagram | `instagram.com/gudcofi_cafeteria` | Home genérica de Instagram |
| Uber Eats | Tienda real del negocio | Home genérica de Uber Eats |
| Calificación (trust) | 4.9 real en Google | "4.x" ilustrativo |
| Menú | ~60 productos reales, precios reales | 8 productos genéricos en 3 categorías, precios "Precio de ejemplo" |
| Galería (alt text) | Menciona "GUD COFI" | Texto genérico |

Los `logo.svg` / `logo-mark.svg` reales se quitaron de `project/assets/` en esta rama (no solo de las referencias): al vivir en `publicDir`, cualquier archivo ahí se sirve públicamente aunque no esté enlazado desde el manifest, así que dejarlos habría expuesto la marca real igualmente.

## Restricciones de uso

- Esta rama no debe presentarse como el sitio oficial de GUD COFI ni de ningún negocio real.
- El aviso "Propuesta demostrativa no oficial" (`business.disclaimer`) debe permanecer visible en el hero.
- No hacer push de esta rama a remotos públicos con datos reales mezclados.

## Qué activar si el cliente muestra interés

1. `git checkout gud-cofi/full-concept` para volver a la versión personalizada con los datos reales de GUD COFI.
2. Si se quiere partir del progreso de contenido hecho en `proposal/prototype` (p. ej. ajustes de estructura de menú), usar `git cherry-pick` selectivo de esos commits sobre `gud-cofi/full-concept`, revisando que no se reintroduzcan los placeholders.
3. No fusionar `proposal/prototype` directamente sobre `gud-cofi/full-concept` sin revisión — sobrescribiría los datos reales con los placeholders.

## Rama

`proposal/prototype`, creada a partir de `gud-cofi/full-concept`.
