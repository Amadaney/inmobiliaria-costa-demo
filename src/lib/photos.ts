import type { ImageMetadata } from 'astro';

// Carga todas las fotos de src/assets/photos. La clave es el nombre del archivo
// sin extensión ("acantilado"), el mismo que usa properties.json.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', {
  eager: true,
});

export const photos: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop()!.replace('.jpg', ''), mod.default]),
);

export function photo(slug: string): ImageMetadata {
  const img = photos[slug];
  if (!img) throw new Error(`Foto no encontrada: ${slug}`);
  return img;
}
