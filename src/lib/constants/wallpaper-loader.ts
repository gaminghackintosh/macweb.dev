// Ленивая загрузка обоев: Vite выносит каждый файл в отдельный чанк,
// поэтому картинка скачивается только когда реально нужна.
// Ключи glob — абсолютные пути от корня проекта.

const WALLPAPERS_ROOT = '/src/lib/assets/images/wallpapers/';

const imageModules = import.meta.glob('/src/lib/assets/images/wallpapers/**/*.{png,webp}', {
  query: '?url',
  import: 'default'
}) as Record<string, () => Promise<string>>;

const cache = new Map<string, string>();

/**
 * Резолвит относительный путь (например `Tahoe/Tahoe Dark.webp`) в URL ассета.
 * Возвращает пустую строку, если файл не найден.
 */
export async function resolveWallpaperPath(relPath: string): Promise<string> {
  if (!relPath) return '';
  if (cache.has(relPath)) return cache.get(relPath)!;

  const loader = imageModules[WALLPAPERS_ROOT + relPath];
  if (!loader) {
    console.warn('[wallpapers] unknown asset path:', relPath);
    return '';
  }

  const url = await loader();
  cache.set(relPath, url);
  return url;
}
