# Discovery — GUD COFI

> Fuente: `bussines/Gud Cofi/Discovery ...md` y `bussines/Gud Cofi/menu json ...md` (carpeta eliminada tras esta migración; ver [decisions.md](./decisions.md)). Dirección, horario, calificación, rango de edad y productos destacados fueron validados directamente por el cliente el 2026-07-12 (capturas de Google Maps y Uber Eats).
> Última actualización: 2026-07-12.

## Información general

| Campo | Valor |
|---|---|
| Nombre | GUD COFI |
| Tipo de negocio | Cafetería |
| Industria | Food & Beverage · Coffee Shop |
| Región | Ciudad del Carmen, Campeche, México |
| Público objetivo | Jóvenes, 21–35 años (confirmado por el cliente; reemplaza los rangos estimados previos — ver [buyer-persona.md](./buyer-persona.md)) |
| Ticket promedio | $100–200 MXN |
| Idioma | Español |
| Etapa | Negocio establecido |
| Canales principales | Instagram · Facebook · Google Maps |

## Objetivo de la web

Permitir que cualquier persona conozca GUD COFI, descubra su menú, encuentre fácilmente la ubicación y decida visitar la cafetería.

Objetivos secundarios: mostrar menú completo, mostrar bebidas destacadas, mostrar ambiente, generar confianza vía reseñas, facilitar llegar, facilitar pedidos por plataformas externas.

## Dirección

**Confirmada por el cliente** (versión Discovery, correcta según visita en persona):

```
Frente a Unidad Deportiva
Avenida Nardos esquina Margarita
Puente de la Unidad
24154
Ciudad del Carmen, Campeche
México
```

La versión corta de `menu.json` (con artefacto "LATAM" de exportación de Google Maps) queda descartada.

## Horario

**Confirmado por el cliente** (captura de Google Maps, coincide con la tabla original de Discovery):

| Día | Horario |
|---|---|
| Lunes | 8:00 AM – 10:00 PM |
| Martes | 8:00 AM – 10:00 PM |
| Miércoles | 8:00 AM – 10:00 PM |
| Jueves | 8:00 AM – 10:00 PM |
| Viernes | 8:00 AM – 10:00 PM |
| Sábado | 8:00 AM – 10:00 PM |
| Domingo | 4:00 PM – 10:00 PM |

El string de `menu.json` (`8:15 a.m. – 9:45 p.m.`) queda descartado como dato desactualizado/artefacto de exportación.

## Contacto

| Campo | Valor |
|---|---|
| Teléfono | +52 938 255 5879 (confirmado) |
| WhatsApp | **Confirmado que no existe como canal separado.** Solo aparece el teléfono en Google Maps e Instagram; no hay link de WhatsApp diferenciado en ninguna fuente pública. No se debe asumir que el teléfono recibe WhatsApp — ver decisión de CTA en [decisions.md](./decisions.md). |
| Email | Confirmado que no existe — ninguna fuente pública lo tiene. |

## Redes y presencia digital

| Canal | Valor |
|---|---|
| Instagram | @gudcofi_cafeteria (314 seguidores, 117 publicaciones al momento del discovery) |
| Facebook | https://www.facebook.com/goodcoffeecafeteria |
| Google Maps | https://www.google.com/maps/place/GUD+COFI,+cafetería./@18.6580931,-91.7995882,17z |
| Uber Eats | Confirmado como plataforma de entrega activa: https://www.ubereats.com/mx/store/gud-cofi/yTd7EVX5X_G8DBoyHe3kKA |

**Rating — confirmado por el cliente:** 4.9 ★ (15 reseñas), rango de precio $100–200, categoría "Cafetería" (captura de Google Maps). El dato de `menu.json` (5.0★/2 reseñas) queda descartado como desactualizado.

## Servicios — modalidades

Consumo en el lugar · Para llevar · Entrega a domicilio (confirmado vía Uber Eats) · Servicio a la mesa.

## Instalaciones

Interior climatizado · Terraza · Sanitario · Estacionamiento gratuito en calle.

## Métodos de pago

Tarjeta de crédito · Tarjeta de débito · NFC. (No se confirma efectivo ni plataformas de delivery específicas — pendiente de validar.)

## Ambiente

Informal, relajado, agradable, a la moda. Ideal para: trabajar con laptop, citas, reuniones, grupos, cena ligera.

**⚠️ Pendiente de validar:** si existe WiFi para clientes — no aparece en reseñas de Google Maps ni en ninguna otra fuente. No prometer "espacio de coworking" hasta confirmarlo (ver [buyer-persona.md](./buyer-persona.md)).

## Propuesta de valor

> "GUD COFI ofrece café de calidad real en un ambiente cálido y cercano, donde las personas pueden disfrutar una buena bebida, trabajar, conversar o compartir con amigos."

## Diferenciadores

Excelente atención al cliente · Ambiente acogedor · Muy buenas reseñas · Marca local · Café con sabor real · Espacio cómodo para trabajar · Comunidad cercana.

## Personalidad de marca

Cercana, cálida, amigable, comunitaria, casual, moderna, sin pretensiones.

## Voz

Conversacional, cercana, positiva, agradecida, natural, uso moderado de emojis.

## Valores

Calidad, calidez humana, comunidad, orgullo local, cercanía.

## Identidad visual

Logo confirmado e incorporado: `project/assets/logo.svg` — mascota ilustrada (taza de café sonriente) + wordmark "GUD COFI" en dos líneas, tipografía condensada/bold, paleta crema (`#EDE0C8`-ish) sobre fondo negro. Paleta de color exacta para theme tokens (`theme.tokens.colorPrimary`/`colorAccent`) sigue sin definirse formalmente — pendiente.

## Categorías de menú (alto nivel)

Bebidas calientes · Bebidas frías · Frappés · Alimentos. El menú detallado con precios vive en [`project/content/products.json`](../project/content/products.json) — fuente única de verdad del menú (ver [decisions.md](./decisions.md)).

Productos destacados/favoritos confirmados vía capturas de Uber Eats: Cappuccino, Cappuccino Especial (Caramelo), Mocaccino, Taro Latte, Iced Taro Latte, Malteada de Vainilla, Croissant — marcados `featured: true` en `products.json`.

**Confirmado que "Bocadillos, Aperitivos, Postres" no existen como categorías** — el menú de Uber Eats es completo con precios y no las incluye; los únicos alimentos son Croissant ($99) y Chapata ($145).

**Dirty Chai — confirmado que es un producto real** (reseña de Google Maps: "Soy fan de sus dirty chai, tienen 3 variantes"), pero **sin precio público en ninguna fuente** y ausente del menú de Uber Eats — posiblemente oferta interna/no siempre disponible. Se deja fuera de `products.json` hasta tener precio confirmado.

## Información pendiente (actualizado 2026-07-12)

- Confirmar si existe WiFi para clientes
- Promociones permanentes
- Historia del negocio
- Fecha de fundación
- Paleta de color de marca exacta (hex) para `theme.tokens`
- Precio del Dirty Chai (producto real, sin precio público)
- Tipografía de marca (sin confirmar — ver [decisions.md](./decisions.md))
