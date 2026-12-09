import type { Component } from 'svelte';

// Panel registry keyed by menu item id (see MENU_SECTIONS in ../constants.ts).
//
// Each entry is a dynamic import, so Rollup emits one chunk per panel and the
// browser downloads a panel only when its section is actually opened. A static
// re-export barrel here would pull all 32 panels into the Settings chunk.
// Adding a panel = adding one line below.
export const PANEL_LOADERS: Record<string, () => Promise<{ default: Component }>> = {
  wifi: () => import('./Network/WiFiSettings.svelte'),
  bluetooth: () => import('./Network/BluetoothSettings.svelte'),
  network: () => import('./Network/NetworkSettings.svelte'),
  vpn: () => import('./Network/VpnSettings.svelte'),

  notifications: () => import('./System/NotificationsSettings.svelte'),
  sound: () => import('./System/SoundSettings.svelte'),
  focus: () => import('./System/FocusSettings.svelte'),
  screentime: () => import('./System/ScreenTimeSettings.svelte'),

  general: () => import('./General/GeneralSettings.svelte'),
  appearance: () => import('./General/AppearanceSettings.svelte'),
  accessibility: () => import('./General/AccessibilitySettings.svelte'),
  menubar: () => import('./General/MenuBarSettings.svelte'),
  controlcenter: () => import('./General/ControlCenterSettings.svelte'),
  appleintelligence: () => import('./General/SiriSettings.svelte'),
  spotlight: () => import('./General/SpotlightSettings.svelte'),
  privacy: () => import('./General/PrivacySettings.svelte'),

  desktopdock: () => import('./Personalization/DesktopDockSettings.svelte'),
  displays: () => import('./Personalization/DisplaysSettings.svelte'),
  wallpaper: () => import('./Personalization/WallpaperSettings.svelte'),
  screensaver: () => import('./Personalization/ScreenSaverSettings.svelte'),

  usersgroups: () => import('./Security/UsersGroupsSettings.svelte'),
  loginitems: () => import('./Security/LoginItemsSettings.svelte'),
  lockscreen: () => import('./Security/LockScreenSettings.svelte'),
  loginpassword: () => import('./Security/LoginPasswordSettings.svelte'),

  passwords: () => import('./Accounts/PasswordsSettings.svelte'),
  internetaccounts: () => import('./Accounts/InternetAccountsSettings.svelte'),
  gamecenter: () => import('./Accounts/GameCenterSettings.svelte'),
  wallet: () => import('./Accounts/WalletSettings.svelte'),

  airpods: () => import('./Hardware/AirPodsSettings.svelte'),
  keyboard: () => import('./Hardware/KeyboardSettings.svelte'),
  mouse: () => import('./Hardware/MouseSettings.svelte'),
  trackpad: () => import('./Hardware/TrackpadSettings.svelte'),
  gamecontrollers: () => import('./Hardware/GameControllersSettings.svelte'),
  printersscanners: () => import('./Hardware/PrintersSettings.svelte')
};
