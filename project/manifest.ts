import type { ProjectManifest } from '../src/types/manifest';

// Datos confirmados en docs/discovery.md. Campos sin dato confirmado se
// dejan pendientes ahí (docs/discovery.md) en vez de inventarse aquí.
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
    googleMapsUrl:
      'https://www.google.com/maps/place/GUD+COFI,+cafetería./@18.6580931,-91.7995882,17z',
  },

  social: {
    instagram: 'https://instagram.com/gudcofi_cafeteria',
    facebook: 'https://www.facebook.com/goodcoffeecafeteria',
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
    { id: 'category-nav' },
    { id: 'featured-products', heading: 'Los Favoritos' },
    { id: 'product-menu', heading: 'Nuestro Menú' },
    { id: 'gallery' },
    { id: 'schedule', heading: 'Horario' },
    { id: 'contact', subtitle: 'Visítanos o pide a domicilio' },
  ],

  cta: {
    primary: {
      label: 'Cómo llegar',
      type: 'link',
      url: 'https://www.google.com/maps/place/GUD+COFI,+cafetería./@18.6580931,-91.7995882,17z',
    },
  },
};
