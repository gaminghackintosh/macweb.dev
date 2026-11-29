import { browser } from '$app/environment';
import { APPS } from '$lib/constants/apps';
import { INITIAL_POSITIONS } from '$lib/constants/positions';
import type { WindowState } from '$lib/types';

class WindowManager {
  windows = $state<WindowState[]>([]);
  openApps = $state<string[]>([]);
  activeWin = $state<string | null>(null);
  minimizedApps = $state<string[]>([]);
  windowStates = $state<Record<string, { x: number; y: number; w: number; h: number }>>({});
  private zCounter = 100;

  openApp = (appId: string, appName?: string) => {
    this.minimizedApps = this.minimizedApps.filter((id) => id !== appId);

    if (!this.windows.some((win) => win.id === appId)) {
      const position = INITIAL_POSITIONS[appId as keyof typeof INITIAL_POSITIONS] ?? { x: 120, y: 80, w: 600, h: 420 };
      const app = APPS.find((item) => item.id === appId);
      const width = appId === 'settings' && browser
        ? Math.min(position.w, Math.max(320, window.innerWidth - 32))
        : position.w;
      const height = appId === 'settings' && browser
        ? Math.min(position.h, Math.max(300, window.innerHeight - 48))
        : position.h;
      const x = appId === 'settings' && browser
        ? Math.round((window.innerWidth - width) / 2)
        : position.x;
      const y = appId === 'settings' && browser
        ? Math.max(28, Math.round((window.innerHeight - height) / 2))
        : position.y;
      this.windows.push({
        id: appId,
        title: appName ?? app?.name ?? appId,
        x,
        y,
        width,
        height,
        zIndex: ++this.zCounter
      });
    }

    if (!this.openApps.includes(appId)) this.openApps.push(appId);
    this.focusWindow(appId);
  };

  closeWindow = (appId: string) => {
    this.windows = this.windows.filter((win) => win.id !== appId);
    this.openApps = this.openApps.filter((id) => id !== appId);
    this.minimizedApps = this.minimizedApps.filter((id) => id !== appId);
    if (this.activeWin === appId) this.activeWin = null;
  };

  minimizeWindow = (appId: string) => {
    if (!this.minimizedApps.includes(appId)) this.minimizedApps.push(appId);
    if (this.activeWin === appId) this.activeWin = null;
  };

  focusWindow = (appId: string) => {
    const target = this.windows.find((win) => win.id === appId);
    if (!target) return;
    // Клик по уже активному верхнему окну не должен каждый раз менять z-index
    // и инвалидировать все окна.
    if (this.activeWin === appId && target.zIndex === this.zCounter) return;
    target.zIndex = ++this.zCounter;
    this.activeWin = appId;
  };

  maximizeWindow = (appId: string) => {
    const win = this.windows.find((item) => item.id === appId);
    if (!win || !browser) return;

    const dockHeight = 80;
    const menuBarHeight = 28;
    const isMaximized = win.x === 0 && win.y === menuBarHeight;

    if (isMaximized) {
      const saved = this.windowStates[appId];
      if (saved) {
        win.x = saved.x;
        win.y = saved.y;
        win.width = saved.w;
        win.height = saved.h;
      }
      return;
    }

    this.windowStates[appId] = { x: win.x, y: win.y, w: win.width, h: win.height };
    win.x = 0;
    win.y = menuBarHeight;
    win.width = window.innerWidth;
    win.height = window.innerHeight - menuBarHeight - dockHeight;
    this.focusWindow(appId);
  };

  updatePosition = (appId: string, x: number, y: number) => {
    const win = this.windows.find((item) => item.id === appId);
    if (!win) return;
    win.x = x;
    win.y = y;
    // Restore после maximize должен возвращать актуальную (перетащенную) позицию.
    const saved = this.windowStates[appId];
    if (saved) {
      saved.x = x;
      saved.y = y;
    }
  };

  updateSize = (appId: string, width: number, height: number) => {
    const win = this.windows.find((item) => item.id === appId);
    if (!win) return;
    win.width = width;
    win.height = height;
    const saved = this.windowStates[appId];
    if (saved) {
      saved.w = width;
      saved.h = height;
    }
  };
}

export const windowManager = new WindowManager();
