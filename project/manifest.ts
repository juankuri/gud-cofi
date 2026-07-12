import type { ProjectManifest } from '../src/types/manifest';

export const manifest: ProjectManifest = {
  project: {
    id: 'demo-tonalli',
    tier: 'menu',
  },

  business: {
    name: 'Tonalli',
    tagline: 'Café de especialidad · Tostado artesanal',
    description:
      'Café de especialidad tostado artesanalmente en Guadalajara. Granos de origen seleccionados y preparaciones de autor.',
  },

  contact: {
    whatsapp: {
      number: '5213300000000',
      message: 'Hola, me gustaría hacer un pedido.',
    },
    phone: '+52 33 0000 0000',
  },

  location: {
    address: 'Av. Chapultepec 200, Col. Americana, Guadalajara, Jalisco',
    googleMapsUrl: 'https://maps.google.com/?q=Av+Chapultepec+200+Guadalajara',
  },

  social: {
    instagram: 'https://instagram.com/demo',
    facebook: 'https://facebook.com/demo',
  },

  theme: {
    preset: 'artisanal',
    tokens: {
      colorPrimary: '#2D5A3D',
      colorAccent: '#C8956C',
    },
  },

  seo: {
    title: 'Tonalli — Café de Especialidad en Guadalajara',
    description:
      'Café de especialidad tostado artesanalmente. Menú de bebidas, alimentos y repostería. Guadalajara.',
    canonicalUrl: 'https://demo-tonalli.example.com',
    locale: 'es-MX',
  },

  sections: [
    { id: 'hero' },
    { id: 'category-nav' },
    { id: 'featured-products', heading: 'Recomendados' },
    { id: 'product-menu', heading: 'Nuestro Menú' },
    { id: 'gallery' },
    { id: 'schedule', heading: 'Horario' },
    { id: 'contact', subtitle: 'Haz tu pedido' },
  ],

  cta: {
    primary: {
      label: 'Pedir por WhatsApp',
      type: 'whatsapp',
    },
  },
};
