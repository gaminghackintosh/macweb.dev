const assetModules = import.meta.glob(
  [
    '../assets/icons/apps/Dark_Themes/*.{png,svg,webp,jpg,jpeg,ico}',
    '../assets/icons/apps/Light_Themes/*.{png,svg,webp,jpg,jpeg,ico}',
    '../assets/icons/apps/macintosh_HD.ico',
    '../assets/icons/finder/*.{png,svg,webp,jpg,jpeg,ico}',
    '../assets/icons/Finder_Icn/*.{png,svg,webp,jpg,jpeg,ico}',
    '../assets/icons/menu/*.{png,svg,webp,jpg,jpeg,ico}',
    '../assets/images/logo/*.{png,svg,webp,jpg,jpeg,ico}'
  ],
  { eager: true, import: 'default' }
) as Record<string, string>;

export function resolveAssetUrl(relativePath?: string | null): string | null {
  if (!relativePath) return null;
  const key = relativePath.startsWith('../')
    ? relativePath
    : `../assets/${relativePath.replace(/^\.\//, '')}`;
  return assetModules[key] ?? null;
}
