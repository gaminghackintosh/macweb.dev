export type AppId =
  | 'finder'
  | 'safari'
  | 'notes'
  | 'terminal'
  | 'music'
  | 'settings'
  | 'calendar'
  | 'calculator';

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface WindowState {
  id: string;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
}

export interface AppDescriptor {
  id: AppId;
  name: string;
  iconPath: string;
  iconPathLight: string;
  icon: string;
  color?: string;
}

export interface Wallpaper {
  id: string;
  name: string;
  image: string;
  thumbnail: string;
}

export interface WallpaperGroup {
  id: string;
  title: string;
  wallpapers: Wallpaper[];
}

export interface ContextMenuItem {
  label?: string;
  type?: 'divider';
  action?: () => void;
  submenu?: boolean;
  disabled?: boolean;
  shortcut?: string;
}

export interface ContextMenuState {
  x: number;
  y: number;
  items: ContextMenuItem[];
}
