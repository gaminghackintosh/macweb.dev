import { WALLPAPER_GROUPS, DEFAULT_WALLPAPER } from '$lib/wallpapers/wallpapers';
import type { Wallpaper } from '$lib/types';

const tahoe = WALLPAPER_GROUPS.find((group) => group.id === 'Tahoe')?.wallpapers ?? [];
const defaultDarkWallpaper = DEFAULT_WALLPAPER;
const defaultLightWallpaper = tahoe.find((item) => item.id === 'Tahoe_1') ?? defaultDarkWallpaper;

class WallpaperStore {
  id = $state(defaultDarkWallpaper.id);
  value = $state(defaultDarkWallpaper.image);
  private custom = false;

  set(wallpaper: Wallpaper) {
    this.id = wallpaper.id;
    this.value = wallpaper.image;
    this.custom = true;
  }

  syncTheme(isLightTheme: boolean) {
    if (this.custom) return;
    const next = isLightTheme ? defaultLightWallpaper : defaultDarkWallpaper;
    this.id = next.id;
    this.value = next.image;
  }
}

export const wallpaper = new WallpaperStore();
