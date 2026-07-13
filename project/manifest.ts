import type { ProjectManifest } from '../src/types/manifest';

// Datos confirmados en docs/discovery.md. Campos sin dato confirmado se
// dejan pendientes ahí (docs/discovery.md) en vez de inventarse aquí.

// Constantes compartidas por más de un campo del manifest, para no repetir
// el mismo valor en dos lugares (ej. Google Maps aparece en `location` y en
// `cta.primary`; Uber Eats en `social` y en `cta.actions`).
const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/GUD+COFI,+cafetería./@18.6580931,-91.7995882,17z';
const UBER_EATS_URL = 'https://www.ubereats.com/mx/store/gud-cofi/yTd7EVX5X_G8DBoyHe3kKA';
const INSTAGRAM_URL = 'https://instagram.com/gudcofi_cafeteria';
const PHONE_TEL = 'tel:+529382555879';

export const manifest: ProjectManifest = {
  project: {
    id: 'gud-cofi',
    tier: 'menu',
  },

  business: {
    name: 'GUD COFI',
    // Propuesta de valor confirmada (docs/discovery.md). El "territorio de
    // marca" ("Tu lugar GUD para...") es una propuesta aún no aprobada por
    // el cliente — no se usa como tagline hasta validarse.
    tagline: 'Cafetería en Ciudad del Carmen',
    description:
      'GUD COFI ofrece café de calidad real en un ambiente cálido y cercano, donde las personas pueden disfrutar una buena bebida, trabajar, conversar o compartir con amigos.',
    logo: '/logo.svg',
    logoMark: '/logo-mark.svg',
  },

  contact: {
    // Pendiente de validar: no se confirma si WhatsApp usa el mismo número
    // que el teléfono (docs/discovery.md). Se usa el teléfono confirmado
    // como mejor dato disponible hasta que se valide.
    whatsapp: {
      number: '529382555879',
      message: 'Hola, me gustaría hacer un pedido.',
    },
    phone: '+52 938 255 5879',
  },

  location: {
    // Dirección confirmada por el cliente (docs/discovery.md).
    address:
      'Frente a Unidad Deportiva, Avenida Nardos esquina Margarita, Puente de la Unidad, 24154, Ciudad del Carmen, Campeche, México',
    googleMapsUrl: GOOGLE_MAPS_URL,
  },

  social: {
    instagram: INSTAGRAM_URL,
    facebook: 'https://www.facebook.com/goodcoffeecafeteria',
    // Confirmado 2026-07-12 (docs/discovery.md) — también referenciado por
    // cta.actions para el CTA "Pedir a domicilio".
    ubereats: UBER_EATS_URL,
  },

  theme: {
    preset: 'dark',
    // Valores aproximados a partir del logo/mascota compartidos por el
    // cliente (project/assets/logo.svg es un trazo monocromático — no trae
    // los hex reales). Pendiente de validar contra la paleta oficial.
    tokens: {
      colorPrimary: '#d9c89a',
      colorAccent: '#c99a5b',
      colorBackground: '#15120f',
      colorText: '#f5efe6',
      // Autohospedada: project/assets/fonts/heading-{600,700}.woff2
      fontHeading: "'Poppins', sans-serif",
    },
  },

  seo: {
    title: 'GUD COFI — Menú Digital',
    description:
      'Menú digital de GUD COFI, cafetería en Ciudad del Carmen, Campeche. Bebidas calientes, frías, frappés y alimentos.',
    locale: 'es-MX',
  },

  sections: [
    { id: 'hero' },
    { id: 'trust' },
    { id: 'featured-products', heading: 'Los Favoritos' },
    // category-nav es la barra sticky (búsqueda + chips); va pegada al menú.
    { id: 'category-nav' },
    { id: 'product-menu', heading: 'Nuestro Menú' },
    // 'gallery' se retira hasta tener fotos reales de ambiente — mostrar los
    // placeholders grises en un menú de cara al cliente resta más de lo que
    // aporta. Re-agregar cuando el cliente entregue fotos del local.
    { id: 'schedule', heading: 'Horario' },
    { id: 'contact', subtitle: 'Visítanos o pide a domicilio' },
  ],

  cta: {
    primary: {
      label: 'Cómo llegar',
      type: 'link',
      url: GOOGLE_MAPS_URL,
      icon: 'map',
    },
    // Resto de las 5 acciones del brief (docs/product-brief.md) — sin
    // WhatsApp: confirmado que no existe como canal separado
    // (docs/decisions.md).
    actions: [
      { label: 'Pedir a domicilio', type: 'link', url: UBER_EATS_URL, icon: 'delivery' },
      { label: 'Llamar', type: 'link', url: PHONE_TEL, icon: 'phone' },
      { label: 'Ver Instagram', type: 'link', url: INSTAGRAM_URL, icon: 'instagram' },
      { label: 'Compartir menú', type: 'share', icon: 'share' },
    ],
  },
};
