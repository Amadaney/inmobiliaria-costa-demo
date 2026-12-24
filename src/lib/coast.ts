// Croquis de la costa de Manabí: puntos reales (latitud, longitud) unidos con una curva suave.
import { ZONES, type ZoneKey } from '../data/site.ts';

const COAST: [number, number][] = [
  [-0.18, -80.31], [-0.3, -80.43], [-0.37, -80.5], [-0.47, -80.455], [-0.6, -80.425], [-0.65, -80.5], [-0.78, -80.52], [-0.87, -80.545],
  [-0.95, -80.64], [-0.94, -80.73], [-0.96, -80.81], [-1.06, -80.91], [-1.16, -80.87], [-1.27, -80.78], [-1.35, -80.745],
  [-1.48, -80.775], [-1.51, -80.82], [-1.56, -80.812], [-1.6, -80.85], [-1.7, -80.81],
];
export const BOX = { w: 300, h: 640 };
const x = (lon: number) => ((lon + 80.98) / 0.76) * BOX.w;
const y = (lat: number) => ((-0.2 - lat) / 1.46) * BOX.h;
const at = ([lat, lon]: [number, number]) => [x(lon), y(lat)];

/** Línea de costa como trazo SVG (Catmull-Rom convertida a Bézier). */
export function coastPath(): string {
  const p = COAST.map(at);
  let d = `M${p[0].map((n) => n.toFixed(1)).join(' ')}`;
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, e] = [p[i - 1] ?? p[i], p[i], p[i + 1], p[i + 2] ?? p[i + 1]];
    const q = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]];
    d += `C${q.map((n) => n.toFixed(1)).join(' ')}`;
  }
  return d;
}

/** Altura (en %) de cada nombre: los pueblos del sur están pegados y necesitan espacio para el dedo. */
const LABEL: Record<ZoneKey, number> = { canoa: 18.5, 'san-lorenzo': 58, 'puerto-cayo': 69, machalilla: 80, 'puerto-lopez': 91 };

/** Pueblos de norte a sur, con su punto en el croquis y la altura de su nombre. */
export const towns = (Object.keys(ZONES) as ZoneKey[])
  .map((key) => ({ key, name: ZONES[key].name, x: x(ZONES[key].lon), y: y(ZONES[key].lat), label: LABEL[key] }))
  .sort((a, b) => a.y - b.y);
