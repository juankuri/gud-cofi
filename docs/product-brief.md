# Product Brief — Menú Digital GUD COFI (MVP v1)

> Última actualización: 2026-07-12.

## Producto

Menú digital responsive para GUD COFI.

## Objetivo

Permitir que una persona explore productos y precios, encuentre una opción según su antojo y después pueda visitar el local o pedir a domicilio.

El usuario ya está dentro del menú, por lo que **"Ver menú" no es un CTA** dentro de este producto.

## Acciones principales

Destinos confirmados 2026-07-12 (ver [decisions.md](./decisions.md) para el detalle de arquitectura pendiente — el manifest solo soporta un CTA hoy, extenderlo a 5 acciones es trabajo de la siguiente sesión):

- **Cómo llegar** → Google Maps (`location.googleMapsUrl`)
- **Pedir a domicilio** → Uber Eats: `https://www.ubereats.com/mx/store/gud-cofi/yTd7EVX5X_G8DBoyHe3kKA` (no WhatsApp — confirmado que no existe como canal separado)
- **Llamar** → `tel:+529382555879`
- **Ver Instagram** → `social.instagram`
- **Compartir menú** → sin destino externo; requiere Web Share API o "copiar enlace" (decisión de implementación)

## Alcance inicial (MVP v1)

- Identidad de GUD COFI
- Estado abierto/cerrado, solo si puede calcularse sin complejidad innecesaria (depende de resolver el conflicto de horario en [discovery.md](./discovery.md))
- Categorías del menú
- Productos y precios
- Navegación sencilla entre categorías
- Buscador, solo si aporta valor real con el tamaño actual del menú (63 productos — probablemente sí aporta valor; decisión de diseño para la siguiente sesión)
- Productos destacados (**confirmados** 2026-07-12 vía Uber Eats: Cappuccino, Cappuccino Especial Caramelo, Mocaccino, Taro Latte, Iced Taro Latte, Malteada de Vainilla, Croissant — ver [decisions.md](./decisions.md))
- Horarios
- Dirección
- Google Maps
- Teléfono
- Pedido mediante plataforma externa
- Instagram y Facebook
- Diseño mobile-first
- Accesibilidad básica
- SEO y metadata básicos

## Fuera de alcance

- Landing institucional completa
- Historia extensa del negocio
- Dashboard
- CMS
- Login
- Carrito
- Pagos dentro del sitio
- Sistema propio de pedidos
- Inventario
- Reservaciones
- Programa de lealtad
- Analítica avanzada

## Nota sobre reseñas

El brief original de negocio marca "Reseñas" como fuera del MVP, mientras que discovery.md y buyer-persona.md señalan las reseñas como relevantes para generar confianza. Esto es una tensión de alcance a confirmar con el cliente, no un vacío de datos — se deja fuera del MVP v1 salvo indicación contraria.

## Fuentes de verdad

- [`docs/discovery.md`](./discovery.md)
- [`docs/buyer-persona.md`](./buyer-persona.md)
- [`docs/decisions.md`](./decisions.md)
- [`project/content/products.json`](../project/content/products.json) (fuente única del menú)
