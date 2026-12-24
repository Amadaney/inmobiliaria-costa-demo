// Lógica del catálogo sin DOM: pasos al mar, filtros y orden. Se prueba con `npm test`.
export interface Item { id: string; type: string; zone: string; price: number; beachMeters: number }
export interface Criteria { type?: string; zone?: string; maxPrice?: number; maxBeach?: number; sort?: string }

/** Pasos aproximados: un paso de adulto mide unos 75 cm. Desde 1.000 se redondea a la centena. */
export function steps(meters: number): number {
  const n = Math.round(meters / 0.75);
  return n >= 1000 ? Math.round(n / 100) * 100 : n;
}

/** Minutos a pie, a unos 80 m por minuto. Nunca menos de 1. */
export const walkMinutes = (meters: number) => Math.max(1, Math.round(meters / 80));

export const matches = (p: Item, c: Criteria) =>
  (!c.type || p.type === c.type) &&
  (!c.zone || p.zone === c.zone) &&
  p.price <= (c.maxPrice || Infinity) &&
  p.beachMeters <= (c.maxBeach || Infinity);

const ORDER: Record<string, (a: Item, b: Item) => number> = {
  near: (a, b) => a.beachMeters - b.beachMeters,
  asc: (a, b) => a.price - b.price,
  desc: (a, b) => b.price - a.price,
};

/** Propiedades que cumplen, ya ordenadas. Por defecto, la más cercana al mar primero. */
export const search = <T extends Item>(list: T[], c: Criteria): T[] =>
  list.filter((p) => matches(p, c)).sort(ORDER[c.sort ?? 'near'] ?? ORDER.near);

/** Mensaje del formulario de contacto. */
export const contactText = (intro: string, name: string, interest: string, message: string) =>
  [`${intro} ${name.trim()}.`, interest, message.trim()].filter(Boolean).join('\n');
