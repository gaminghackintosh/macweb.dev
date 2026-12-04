import { APP_ICONS, APP_ICONS_LIGHT, APP_ICON_FALLBACK } from '$lib/constants/paths';

export const APPS = [
  {
    id: 'finder',
    name: 'Finder',
    iconPath: APP_ICONS.finder,
    iconPathLight: APP_ICONS_LIGHT.finder,
    icon: APP_ICON_FALLBACK.finder
  },
  {
    id: 'safari',
    name: 'Safari',
    iconPath: APP_ICONS.safari,
    iconPathLight: APP_ICONS_LIGHT.safari,
    icon: APP_ICON_FALLBACK.safari,
    color: '#ffffff'
  },
  {
    id: 'notes',
    name: 'Notes',
    iconPath: APP_ICONS.notes,
    iconPathLight: APP_ICONS_LIGHT.notes,
    icon: APP_ICON_FALLBACK.notes,
    color: '#FFD60A'
  },
  {
    id: 'terminal',
    name: 'Terminal',
    iconPath: APP_ICONS.terminal,
    icon: APP_ICON_FALLBACK.terminal,
    color: '#1C1C1E'
  },
  {
    id: 'music',
    name: 'Music',
    iconPath: APP_ICONS.music,
    iconPathLight: APP_ICONS_LIGHT.music,
    icon: APP_ICON_FALLBACK.music,
    color: '#FF375F'
  },
  {
    id: 'settings',
    name: 'Settings',
    iconPath: APP_ICONS.settings,
    iconPathLight: APP_ICONS_LIGHT.settings,
    icon: APP_ICON_FALLBACK.settings,
    color: '#636366'
  },
  {
    id: 'calendar',
    name: 'Calendar',
    iconPath: APP_ICONS.calendar,
    iconPathLight: APP_ICONS_LIGHT.calendar,
    icon: APP_ICON_FALLBACK.calendar,
    color: '#FF3B30'
  },
  {
    id: 'calculator',
    name: 'Calculator',
    iconPath: APP_ICONS.calculator,
    iconPathLight: APP_ICONS_LIGHT.calculator,
    icon: APP_ICON_FALLBACK.calculator,
    color: '#FF9500'
  },
  {
    id: 'macintoshHD',
    name: 'MacintoshHD',
    iconPath: APP_ICONS.macintoshHD,
    iconPathLight: APP_ICONS_LIGHT.macintoshHD,
    icon: APP_ICON_FALLBACK.macintoshHD,
    color: '#FF3B30'
  }
];
