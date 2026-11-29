// ─── macOS Sequoia ───────────────────────────────────────────────────
import Sequoia_1 from '$lib/assets/images/wallpapers/Sequoia/wallpaper_default.png';
import Sequoia_2 from '$lib/assets/images/wallpapers/Sequoia/wallpaper_2.png';
import Sequoia_3 from '$lib/assets/images/wallpapers/Sequoia/wallpaper_3.png';
import Sequoia_4 from '$lib/assets/images/wallpapers/Sequoia/wallpaper_4.png';
import Sequoia_5 from '$lib/assets/images/wallpapers/Sequoia/wallpaper_5.png';
import Sequoia_6 from '$lib/assets/images/wallpapers/Sequoia/wallpaper_6.png';
import Sequoia_7 from '$lib/assets/images/wallpapers/Sequoia/wallpaper_7.png';
import Sequoia_8 from '$lib/assets/images/wallpapers/Sequoia/wallpaper_8.png';
import Sequoia_9 from '$lib/assets/images/wallpapers/Sequoia/wallpaper_9.png';
import Sequoia_10 from '$lib/assets/images/wallpapers/Sequoia/wallpaper_10.png';
import Sequoia_11 from '$lib/assets/images/wallpapers/Sequoia/wallpaper_11.png';

import Sequoia_1_thumb from '$lib/assets/images/wallpapers/Sequoia/thumbs/wallpaper_default_thumb.png';
import Sequoia_2_thumb from '$lib/assets/images/wallpapers/Sequoia/thumbs/wallpaper_2_thumb.png';
import Sequoia_3_thumb from '$lib/assets/images/wallpapers/Sequoia/thumbs/wallpaper_3_thumb.png';
import Sequoia_4_thumb from '$lib/assets/images/wallpapers/Sequoia/thumbs/wallpaper_4_thumb.png';
import Sequoia_5_thumb from '$lib/assets/images/wallpapers/Sequoia/thumbs/wallpaper_5_thumb.png';
import Sequoia_6_thumb from '$lib/assets/images/wallpapers/Sequoia/thumbs/wallpaper_6_thumb.png';
import Sequoia_7_thumb from '$lib/assets/images/wallpapers/Sequoia/thumbs/wallpaper_7_thumb.png';
import Sequoia_8_thumb from '$lib/assets/images/wallpapers/Sequoia/thumbs/wallpaper_8_thumb.png';
import Sequoia_9_thumb from '$lib/assets/images/wallpapers/Sequoia/thumbs/wallpaper_9_thumb.png';
import Sequoia_10_thumb from '$lib/assets/images/wallpapers/Sequoia/thumbs/wallpaper_10_thumb.png';
import Sequoia_11_thumb from '$lib/assets/images/wallpapers/Sequoia/thumbs/wallpaper_11_thumb.png';

// ─── macOS Tahoe ─────────────────────────────────────────────────────
import Tahoe_1 from '$lib/assets/images/wallpapers/Tahoe/Tahoe Light.webp';
import Tahoe_2 from '$lib/assets/images/wallpapers/Tahoe/Tahoe Dark.webp';

import Tahoe_Beach_Dawn from '$lib/assets/images/wallpapers/Tahoe/26-Tahoe-Beach-Dawn.webp';
import Tahoe_Beach_Day from '$lib/assets/images/wallpapers/Tahoe/26-Tahoe-Beach-Day.webp';
import Tahoe_Beach_Dusk from '$lib/assets/images/wallpapers/Tahoe/26-Tahoe-Beach-Dusk.webp';
import Tahoe_Beach_Night from '$lib/assets/images/wallpapers/Tahoe/26-Tahoe-Beach-Night.webp';

import Tahoe_1_thumb from '$lib/assets/images/wallpapers/Tahoe/thumbs/Tahoe Light_thumb.webp';
import Tahoe_2_thumb from '$lib/assets/images/wallpapers/Tahoe/thumbs/Tahoe Dark_thumb.webp';

import Tahoe_Beach_Dawn_thumb from '$lib/assets/images/wallpapers/Tahoe/thumbs/26-Tahoe-Beach-Dawn_thumb.png';
import Tahoe_Beach_Day_thumb from '$lib/assets/images/wallpapers/Tahoe/thumbs/26-Tahoe-Beach-Day_thumb.png';
import Tahoe_Beach_Dusk_thumb from '$lib/assets/images/wallpapers/Tahoe/thumbs/26-Tahoe-Beach-Dusk_thumb.png';
import Tahoe_Beach_Night_thumb from '$lib/assets/images/wallpapers/Tahoe/thumbs/26-Tahoe-Beach-Night_thumb.png';

// ═══════════════════════════════════════════════════════════════════
//  WALLPAPER GROUPS
// ═══════════════════════════════════════════════════════════════════

export const WALLPAPER_GROUPS = [
  {
    id: 'sequoia',
    title: 'macOS Sequoia',
    wallpapers: [
      { id: 'sequoia_1', name: 'Sequoia Default', image: Sequoia_1, thumbnail: Sequoia_1_thumb },
      { id: 'sequoia_2', name: 'Sequoia Forest', image: Sequoia_2, thumbnail: Sequoia_2_thumb },
      { id: 'sequoia_3', name: 'Sequoia Lake', image: Sequoia_3, thumbnail: Sequoia_3_thumb },
      { id: 'sequoia_4', name: 'Sequoia Mountain', image: Sequoia_4, thumbnail: Sequoia_4_thumb },
      { id: 'sequoia_5', name: 'Sequoia Sunset', image: Sequoia_5, thumbnail: Sequoia_5_thumb },
      { id: 'sequoia_6', name: 'Sequoia Night', image: Sequoia_6, thumbnail: Sequoia_6_thumb },
      { id: 'sequoia_7', name: 'Sequoia Abstract', image: Sequoia_7, thumbnail: Sequoia_7_thumb },
      { id: 'sequoia_8', name: 'Sequoia Waves', image: Sequoia_8, thumbnail: Sequoia_8_thumb },
      { id: 'sequoia_9', name: 'Sequoia Desert', image: Sequoia_9, thumbnail: Sequoia_9_thumb },
      { id: 'sequoia_10', name: 'Sequoia City', image: Sequoia_10, thumbnail: Sequoia_10_thumb },
      { id: 'sequoia_11', name: 'Sequoia Vintage', image: Sequoia_11, thumbnail: Sequoia_11_thumb }
    ]
  },
  {
    id: 'Tahoe',
    title: 'macOS Tahoe',
    wallpapers: [
      { id: 'Tahoe_1', name: 'Tahoe Light', image: Tahoe_1, thumbnail: Tahoe_1_thumb },
      { id: 'Tahoe_2', name: 'Tahoe Dark', image: Tahoe_2, thumbnail: Tahoe_2_thumb },
      {
        id: 'Tahoe_3',
        name: 'Tahoe Beach Dawn',
        image: Tahoe_Beach_Dawn,
        thumbnail: Tahoe_Beach_Dawn_thumb
      },
      {
        id: 'Tahoe_4',
        name: 'Tahoe Beach Day',
        image: Tahoe_Beach_Day,
        thumbnail: Tahoe_Beach_Day_thumb
      },
      {
        id: 'Tahoe_5',
        name: 'Tahoe Beach Dusk',
        image: Tahoe_Beach_Dusk,
        thumbnail: Tahoe_Beach_Dusk_thumb
      },
      {
        id: 'Tahoe_6',
        name: 'Tahoe Beach Night',
        image: Tahoe_Beach_Night,
        thumbnail: Tahoe_Beach_Night_thumb
      }
    ]
  }
];

const SEQUOIA_GROUP = 0;
const TAHOE_GROUP = 1;

export const DEFAULT_WALLPAPER = WALLPAPER_GROUPS[TAHOE_GROUP].wallpapers[3];
export const WALLPAPERS = WALLPAPER_GROUPS.flatMap((g) => g.wallpapers);

export function getWallpaperById(id: string) {
  return WALLPAPERS.find((w) => w.id === id) || DEFAULT_WALLPAPER;
}
