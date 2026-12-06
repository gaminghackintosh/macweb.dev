// Обои описываются относительными путями к файлам в `src/lib/assets/images/wallpapers/`.
// Реальные URL резолвятся лениво через `resolveWallpaperPath` (см. wallpaper-loader.ts),
// поэтому все файлы выносятся из основного бандла и скачиваются по требованию.

// ═══════════════════════════════════════════════════════════════════
//  WALLPAPER GROUPS
// ═══════════════════════════════════════════════════════════════════

export const WALLPAPER_GROUPS = [
  {
    id: 'sequoia',
    title: 'macOS Sequoia',
    wallpapers: [
      {
        id: 'sequoia_1',
        name: 'Sequoia Default',
        image: 'Sequoia/wallpaper_default.png',
        thumbnail: 'Sequoia/thumbs/wallpaper_default_thumb.png'
      },
      {
        id: 'sequoia_2',
        name: 'Sequoia Forest',
        image: 'Sequoia/wallpaper_2.png',
        thumbnail: 'Sequoia/thumbs/wallpaper_2_thumb.png'
      },
      {
        id: 'sequoia_3',
        name: 'Sequoia Lake',
        image: 'Sequoia/wallpaper_3.png',
        thumbnail: 'Sequoia/thumbs/wallpaper_3_thumb.png'
      },
      {
        id: 'sequoia_4',
        name: 'Sequoia Mountain',
        image: 'Sequoia/wallpaper_4.png',
        thumbnail: 'Sequoia/thumbs/wallpaper_4_thumb.png'
      },
      {
        id: 'sequoia_5',
        name: 'Sequoia Sunset',
        image: 'Sequoia/wallpaper_5.png',
        thumbnail: 'Sequoia/thumbs/wallpaper_5_thumb.png'
      },
      {
        id: 'sequoia_6',
        name: 'Sequoia Night',
        image: 'Sequoia/wallpaper_6.png',
        thumbnail: 'Sequoia/thumbs/wallpaper_6_thumb.png'
      },
      {
        id: 'sequoia_7',
        name: 'Sequoia Abstract',
        image: 'Sequoia/wallpaper_7.png',
        thumbnail: 'Sequoia/thumbs/wallpaper_7_thumb.png'
      },
      {
        id: 'sequoia_8',
        name: 'Sequoia Waves',
        image: 'Sequoia/wallpaper_8.png',
        thumbnail: 'Sequoia/thumbs/wallpaper_8_thumb.png'
      },
      {
        id: 'sequoia_9',
        name: 'Sequoia Desert',
        image: 'Sequoia/wallpaper_9.png',
        thumbnail: 'Sequoia/thumbs/wallpaper_9_thumb.png'
      },
      {
        id: 'sequoia_10',
        name: 'Sequoia City',
        image: 'Sequoia/wallpaper_10.png',
        thumbnail: 'Sequoia/thumbs/wallpaper_10_thumb.png'
      },
      {
        id: 'sequoia_11',
        name: 'Sequoia Vintage',
        image: 'Sequoia/wallpaper_11.png',
        thumbnail: 'Sequoia/thumbs/wallpaper_11_thumb.png'
      }
    ]
  },
  {
    id: 'Tahoe',
    title: 'macOS Tahoe',
    wallpapers: [
      {
        id: 'Tahoe_1',
        name: 'Tahoe Light',
        image: 'Tahoe/Tahoe Light.webp',
        thumbnail: 'Tahoe/thumbs/Tahoe Light_thumb.webp'
      },
      {
        id: 'Tahoe_2',
        name: 'Tahoe Dark',
        image: 'Tahoe/Tahoe Dark.webp',
        thumbnail: 'Tahoe/thumbs/Tahoe Dark_thumb.webp'
      },
      {
        id: 'Tahoe_3',
        name: 'Tahoe Beach Dawn',
        image: 'Tahoe/26-Tahoe-Beach-Dawn.webp',
        thumbnail: 'Tahoe/thumbs/26-Tahoe-Beach-Dawn_thumb.png'
      },
      {
        id: 'Tahoe_4',
        name: 'Tahoe Beach Day',
        image: 'Tahoe/26-Tahoe-Beach-Day.webp',
        thumbnail: 'Tahoe/thumbs/26-Tahoe-Beach-Day_thumb.png'
      },
      {
        id: 'Tahoe_5',
        name: 'Tahoe Beach Dusk',
        image: 'Tahoe/26-Tahoe-Beach-Dusk.webp',
        thumbnail: 'Tahoe/thumbs/26-Tahoe-Beach-Dusk_thumb.png'
      },
      {
        id: 'Tahoe_6',
        name: 'Tahoe Beach Night',
        image: 'Tahoe/26-Tahoe-Beach-Night.webp',
        thumbnail: 'Tahoe/thumbs/26-Tahoe-Beach-Night_thumb.png'
      }
    ]
  }
];

const TAHOE_GROUP = 1;

export const DEFAULT_WALLPAPER = WALLPAPER_GROUPS[TAHOE_GROUP].wallpapers[4];
