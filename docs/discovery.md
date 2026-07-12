# Discovery — GUD COFI

> Fuente: `bussines/Gud Cofi/Discovery ...md` y `bussines/Gud Cofi/menu json ...md` (carpeta eliminada tras esta migración; ver [decisions.md](./decisions.md)).
> Última actualización: 2026-07-12.

## Información general

| Campo | Valor |
|---|---|
| Nombre | GUD COFI |
| Tipo de negocio | Cafetería |
| Industria | Food & Beverage · Coffee Shop |
| Región | Ciudad del Carmen, Campeche, México |
| Público objetivo | Jóvenes y adultos (20–40 años) — ver conflicto de rango en [buyer-persona.md](./buyer-persona.md) |
| Ticket promedio | $100–200 MXN |
| Idioma | Español |
| Etapa | Negocio establecido |
| Canales principales | Instagram · Facebook · Google Maps |

## Objetivo de la web

Permitir que cualquier persona conozca GUD COFI, descubra su menú, encuentre fácilmente la ubicación y decida visitar la cafetería.

Objetivos secundarios: mostrar menú completo, mostrar bebidas destacadas, mostrar ambiente, generar confianza vía reseñas, facilitar llegar, facilitar pedidos por plataformas externas.

## Dirección

**⚠️ Pendiente de validar — dos fuentes distintas y no idénticas:**

Discovery (versión más completa):
```
Frente a Unidad Deportiva
Avenida Nardos esquina Margarita
Puente de la Unidad
24154
Ciudad del Carmen, Campeche
México
```

menu.json (versión corta, omite "Puente de la Unidad", incluye artefacto "LATAM" probablemente de exportación de Google Maps):
```
Frente A Unidad Deportiva Avenida Nardos, Margarita Esquina, Ciudad Del Carmen, LATAM 24154
```

## Horario

**⚠️ Pendiente de validar — conflicto entre dos fuentes:**

Discovery (tabla día por día):

| Día | Horario |
|---|---|
| Lunes | 8:00 AM – 10:00 PM |
| Martes | 8:00 AM – 10:00 PM |
| Miércoles | 8:00 AM – 10:00 PM |
| Jueves | 8:00 AM – 10:00 PM |
| Viernes | 8:00 AM – 10:00 PM |
| Sábado | 8:00 AM – 10:00 PM |
| Domingo | 4:00 PM – 10:00 PM |

menu.json (string único, sin distinción por día): `8:15 a.m. – 9:45 p.m.`

Debe confirmarse con el negocio antes de publicar horario en el sitio.

## Contacto

| Campo | Valor |
|---|---|
| Teléfono | +52 938 255 5879 (confirmado) |
| WhatsApp | Pendiente de validar — no se confirma si usa el mismo número que el teléfono |
| Email | Pendiente de validar — no existe registro |

## Redes y presencia digital

| Canal | Valor |
|---|---|
| Instagram | @gudcofi_cafeteria (314 seguidores, 117 publicaciones al momento del discovery) |
| Facebook | https://www.facebook.com/goodcoffeecafeteria |
| Google Maps | https://www.google.com/maps/place/GUD+COFI,+cafetería./@18.6580931,-91.7995882,17z |

**Rating — Pendiente de validar, dos fuentes conflictivas:**
- Discovery: 4.9 ★, "Excelente percepción de servicio" (sin conteo de reseñas).
- menu.json: rating 5.0, 2 reseñas.

## Servicios — modalidades

Consumo en el lugar · Para llevar · Entrega a domicilio · Servicio a la mesa.

## Instalaciones

Interior climatizado · Terraza · Sanitario · Estacionamiento gratuito en calle.

## Métodos de pago

Tarjeta de crédito · Tarjeta de débito · NFC. (No se confirma efectivo ni plataformas de delivery específicas — pendiente de validar.)

## Ambiente

Informal, relajado, agradable, a la moda. Ideal para: trabajar con laptop, citas, reuniones, grupos, cena ligera.

**⚠️ Pendiente de validar:** si existe WiFi para clientes. No prometer "espacio de coworking" hasta confirmarlo (ver [buyer-persona.md](./buyer-persona.md)).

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

**⚠️ Pendiente de validar.** Se mencionan como existentes: logo, mascota, fotografías del local/bebidas/equipo/clientes — pero no se incluyó ningún archivo de logo, código de color ni referencia visual concreta. No hay paleta de marca confirmada.

## Categorías de menú (alto nivel)

Bebidas calientes · Bebidas frías · Frappés · Alimentos. El menú detallado con precios vive en [`src/content/menu.json`](../src/content/menu.json).

**⚠️ Pendiente de validar:** Discovery menciona "Bocadillos, Aperitivos, Postres" y "Dirty Chai" como parte de la oferta, pero ninguno tiene precio ni aparece en el menú real (`menu.json`) — no existen como productos concretos todavía.

## Información pendiente (marcada explícitamente en la fuente original)

- Email de contacto
- Confirmar si WhatsApp usa el mismo número que el teléfono
- Confirmar si existe WiFi para clientes
- Promociones permanentes
- Historia del negocio
- Fecha de fundación
- Archivos originales del logo
