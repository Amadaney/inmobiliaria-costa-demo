// Datos generales del sitio. Todo es ficticio: es un proyecto demo.
export const SITE = {
  name: 'Costa Viva Terrenos',
  // Número FICTICIO (solo ceros). Cambiar por el WhatsApp real del cliente.
  whatsapp: '593000000000',
  email: 'hola@costaviva.example',
  url: 'https://costaviva.example',
};

// Zonas de la costa de Manabí. Las coordenadas son el centro aproximado del
// pueblo (no de un lote): el mapa muestra la zona, no una dirección exacta.
export const ZONES = {
  'puerto-lopez': { name: 'Puerto López', lat: -1.56, lon: -80.81 },
  machalilla: { name: 'Machalilla', lat: -1.48, lon: -80.77 },
  'puerto-cayo': { name: 'Puerto Cayo', lat: -1.35, lon: -80.74 },
  'san-lorenzo': { name: 'San Lorenzo', lat: -1.06, lon: -80.9 },
  canoa: { name: 'Canoa', lat: -0.47, lon: -80.45 },
} as const;

export type ZoneKey = keyof typeof ZONES;
export type Lang = 'es' | 'en';

export interface Property {
  id: string;
  type: 'land' | 'house';
  zone: ZoneKey;
  price: number;
  areaM2: number;
  builtM2?: number;
  bedrooms?: number;
  bathrooms?: number;
  beachMeters: number;
  services: string[];
  photos: string[];
  featured: boolean;
  video: string | null; // ID de YouTube del recorrido; null = aún no hay video
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
}

export const formatPrice = (n: number, lang: Lang) =>
  new Intl.NumberFormat(lang === 'es' ? 'es-EC' : 'en-US', {
    style: 'currency',
    currency: 'USD',
    currencyDisplay: 'code',
    maximumFractionDigits: 0,
  }).format(n);

export const formatNumber = (n: number, lang: Lang) =>
  new Intl.NumberFormat(lang === 'es' ? 'es-EC' : 'en-US').format(n);

export const formatDistance = (m: number, lang: Lang) =>
  m >= 1000 ? `${formatNumber(m / 1000, lang)} km` : `${formatNumber(m, lang)} m`;

export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
