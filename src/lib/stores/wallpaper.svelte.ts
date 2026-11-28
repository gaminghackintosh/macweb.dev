import { WALLPAPER_GROUPS, DEFAULT_WALLPAPER } from '$lib/constants/wallpapers';
import type { Wallpaper } from '$lib/types';

const tahoe = WALLPAPER_GROUPS.find((group) => group.id === 'Tahoe')?.wallpapers ?? [];
const defaultDark = DEFAULT_WALLPAPER.image;
const defaultLight = tahoe.find((item) => item.id === 'Tahoe_1')?.image ?? defaultDark;

class WallpaperStore {
  id = $state('tahoe_default');
  value = $state(defaultDark);
  private custom = false;

  set(wallpaper: Wallpaper) {
    this.id = wallpaper.id;
    this.value = wallpaper.image;
    this.custom = true;
  }

  syncTheme(isLightTheme: boolean) {
    if (this.custom) return;
    this.value = isLightTheme ? defaultLight : defaultDark;
  }
}

export const wallpaper = new WallpaperStore();
