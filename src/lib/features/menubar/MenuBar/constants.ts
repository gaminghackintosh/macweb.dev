// ═══════════════════════════════════════════════════════════════════
//  CONSTANTS
// ═══════════════════════════════════════════════════════════════════

export const WIFI_NAME = 'Kernel Panic Network';

export interface AppleMenuOption {
  id: string;
  label?: string;
  type?: 'divider';
  dynamicApp?: boolean;
  dynamicUser?: boolean;
  shortcut?: string;
  submenu?: boolean;
}

export const APPLE_MENU_OPTIONS: readonly AppleMenuOption[] = Object.freeze([
  { id: 'about', label: 'About This Mac' },
  { id: 'div1', type: 'divider' },
  { id: 'settings', label: 'System Settings…' },
  { id: 'appstore', label: 'App Store…' },
  { id: 'div2', type: 'divider' },
  { id: 'recent', label: 'Recent Items', submenu: true },
  { id: 'div3', type: 'divider' },
  { id: 'force', label: 'Force Quit', dynamicApp: true, shortcut: '⌥⇧⌘Q' },
  { id: 'div4', type: 'divider' },
  { id: 'sleep', label: 'Sleep' },
  { id: 'restart', label: 'Restart…' },
  { id: 'shutdown', label: 'Shut Down…' },
  { id: 'div5', type: 'divider' },
  { id: 'lock', label: 'Lock Screen', shortcut: '⌃⌘Q' },
  { id: 'logout', label: 'Log Out', dynamicUser: true, shortcut: '⇧⌘Q' }
]);

export const MENU_OPTIONS: Readonly<Record<string, readonly string[]>> = Object.freeze({
  File: ['New Folder', 'New Window', 'Open…', 'Close Window'],
  Edit: ['Undo', 'Redo', 'Cut', 'Copy', 'Paste', 'Select All'],
  View: ['Show Sidebar', 'Show Path Bar', 'Sort By', 'Clean Up'],
  Window: ['Minimize', 'Zoom', 'Bring All to Front', 'Close Window'],
  Help: ['Search', 'About This Mac']
});
