// Обои стартовой страницы Safari. Файлы лежат в
// `src/lib/assets/images/Safari_Wallpapers/` и резолвятся лениво через
// import.meta.glob, поэтому скачиваются только когда реально нужны.

export interface SafariWallpaper {
  id: string;
  name: string;
  file: string;
}

const SAFARI_WALLPAPERS_ROOT = '/src/lib/assets/images/Safari_Wallpapers/';

const wallpaperModules = import.meta.glob('/src/lib/assets/images/Safari_Wallpapers/*.webp', {
  query: '?url',
  import: 'default'
}) as Record<string, () => Promise<string>>;

export const SAFARI_WALLPAPERS: SafariWallpaper[] = [
  { id: 'dogface-butterfly', name: 'Dogface Butterfly', file: 'dogface-butterfly.webp' },
  { id: 'california-quail', name: 'California Quail', file: 'california-quail.webp' },
  { id: 'grizzly-bear', name: 'Grizzly Bear', file: 'grizzly-bear.webp' },
  { id: 'sierra-mountains', name: 'Sierra Mountains', file: 'sierra-mountains.webp' }
];

export const DEFAULT_SAFARI_WALLPAPER = SAFARI_WALLPAPERS[0].id;

const cache = new Map<string, string>();

/** Резолвит id обоев в URL ассета; пустая строка, если id неизвестен. */
export async function resolveSafariWallpaper(id: string): Promise<string> {
  if (!id) return '';
  if (cache.has(id)) return cache.get(id)!;

  const wallpaper = SAFARI_WALLPAPERS.find((item) => item.id === id);
  if (!wallpaper) {
    console.warn('[safari wallpapers] unknown id:', id);
    return '';
  }

  const loader = wallpaperModules[SAFARI_WALLPAPERS_ROOT + wallpaper.file];
  if (!loader) {
    console.warn('[safari wallpapers] missing asset:', wallpaper.file);
    return '';
  }

  const url = await loader();
  cache.set(id, url);
  return url;
}
