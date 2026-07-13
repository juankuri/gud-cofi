import type { ProjectManifest } from '../src/types/manifest';

// Versión demostrativa neutra (rama proposal/prototype) — ver docs/prototype.md.
// Destinos genéricos, no del negocio real: sirven para mostrar que los CTA
// funcionan sin apuntar a datos reales de ningún negocio.
const GOOGLE_MAPS_URL = 'https://www.google.com/maps/search/cafeter%C3%ADa';
const UBER_EATS_URL = 'https://www.ubereats.com';
const INSTAGRAM_URL = 'https://www.instagram.com';

export const manifest: ProjectManifest = {
  project: {
    id: 'cafeteria-demo',
    tier: 'menu',
  },

  business: {
    name: 'CAFETERÍA',
    tagline: 'Menú digital demostrativo',
    description:
      'Así se ve un menú digital hecho a medida: café, bebidas y postres, listo para adaptarse a cualquier cafetería.',
    logo: '/logo-demo.svg',
    logoMark: '/logo-demo.svg',
    disclaimer: 'Propuesta demostrativa no oficial',
  },

  contact: {
    whatsapp: {
      number: '520000000000',
      message: 'Hola, me gustaría hacer un pedido.',
    },
    phone: '+52 000 000 0000',
  },

  location: {
    address: 'Ubicación del negocio',
    googleMapsUrl: GOOGLE_MAPS_URL,
  },

  social: {
    instagram: INSTAGRAM_URL,
    ubereats: UBER_EATS_URL,
  },

  theme: {
    preset: 'dark',
    tokens: {
      colorPrimary: '#d9c89a',
      colorAccent: '#c99a5b',
      colorBackground: '#15120f',
      colorText: '#f5efe6',
      fontHeading: "'Poppins', sans-serif",
    },
  },

  seo: {
    title: 'Menú digital para cafetería — demostración',
    description:
      'Demostración de menú digital para cafeterías: bebidas calientes, frías y alimentos. Contenido e información ilustrativos.',
    locale: 'es-MX',
  },

  sections: [
    { id: 'hero' },
    { id: 'trust' },
    { id: 'featured-products', heading: 'Ejemplos destacados' },
    { id: 'category-nav' },
    { id: 'product-menu', heading: 'Nuestro Menú' },
    { id: 'schedule', heading: 'Horario' },
    { id: 'contact', subtitle: 'Visítanos o pide a domicilio' },
  ],

  cta: {
    primary: {
      label: 'Ver menú',
      type: 'link',
      url: '#product-menu',
      icon: 'menu',
    },
    secondary: {
      label: 'Cómo llegar',
      type: 'link',
      url: GOOGLE_MAPS_URL,
      icon: 'map',
    },
    actions: [
      { label: 'Pedir a domicilio', type: 'link', url: UBER_EATS_URL, icon: 'ubereats' },
      { label: 'Ver Instagram', type: 'link', url: INSTAGRAM_URL, icon: 'instagram' },
      { label: 'Compartir menú', type: 'share', icon: 'share' },
    ],
  },
};
