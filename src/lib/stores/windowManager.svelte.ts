import { browser } from '$app/environment';
import { APPS } from '$lib/constants/apps';
import { INITIAL_POSITIONS, MENU_BAR_HEIGHT } from '$lib/constants/positions';
import type { WindowState } from '$lib/types';

const FALLBACK_DOCK_RESERVE = 88;
const DOCK_CLEARANCE = 8;
const MIN_WINDOW_HEIGHT = 200;

let dockReserveCache: number | null = null;

function measureDockReserve() {
  if (!browser) return FALLBACK_DOCK_RESERVE + DOCK_CLEARANCE;

  const dock = document.querySelector('.dock-container');
  if (!dock) {
    dockReserveCache = null;
    return FALLBACK_DOCK_RESERVE + DOCK_CLEARANCE;
  }

  dockReserveCache =
    Math.ceil(window.innerHeight - dock.getBoundingClientRect().top) + DOCK_CLEARANCE;
  return dockReserveCache;
}

function getDockReserve() {
  return dockReserveCache ?? measureDockReserve();
}

if (browser) {
  window.addEventListener(
    'resize',
    () => {
      dockReserveCache = null;
    },
    { passive: true }
  );
}

class WindowManager {
  windows = $state<WindowState[]>([]);
  openApps = $state<string[]>([]);
  activeWin = $state<string | null>(null);
  minimizedApps = $state<string[]>([]);
  windowStates = $state<Record<string, { x: number; y: number; w: number; h: number }>>({});
  isWindowInteracting = $state(false);
  private zCounter = 100;

  openApp = (appId: string, appName?: string) => {
    this.minimizedApps = this.minimizedApps.filter((id) => id !== appId);

    if (!this.windows.some((win) => win.id === appId)) {
      const position = INITIAL_POSITIONS[appId as keyof typeof INITIAL_POSITIONS] ?? {
        x: 120,
        y: 80,
        w: 600,
        h: 420
      };
      const app = APPS.find((item) => item.id === appId);
      let width = position.w;
      let height = position.h;
      let x = position.x;
      let y = position.y;

      if (browser) {
        if (appId === 'settings') {
          width = Math.min(width, Math.max(320, window.innerWidth - 32));
          height = Math.min(height, Math.max(300, window.innerHeight - 48));
          x = Math.round((window.innerWidth - width) / 2);
          y = Math.round((window.innerHeight - height) / 2);
        }

        const safeBottom = window.innerHeight - getDockReserve();
        width = Math.min(width, window.innerWidth);
        y = Math.max(MENU_BAR_HEIGHT, Math.min(y, safeBottom - MIN_WINDOW_HEIGHT));
        height = Math.min(height, Math.max(MIN_WINDOW_HEIGHT, safeBottom - y));
        x = Math.max(0, Math.min(x, window.innerWidth - width));
      }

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
    if (this.activeWin === appId && target.zIndex === this.zCounter) return;
    target.zIndex = ++this.zCounter;
    this.activeWin = appId;
  };

  isWindowMaximized = (win: WindowState) => {
    if (!browser) return false;

    const safeBottom = window.innerHeight - getDockReserve();
    const maxHeight = Math.max(MIN_WINDOW_HEIGHT, safeBottom - MENU_BAR_HEIGHT);

    return (
      (win.x === 0 &&
        win.y === MENU_BAR_HEIGHT &&
        win.width >= window.innerWidth - 2) ||
      (win.id === 'settings' &&
        win.y === MENU_BAR_HEIGHT &&
        win.height >= maxHeight - 2)
    );
  };

  maximizeWindow = (appId: string) => {
    const win = this.windows.find((item) => item.id === appId);
    if (!win || !browser) return;

    const menuBarHeight = MENU_BAR_HEIGHT;
    const safeBottom = window.innerHeight - getDockReserve();
    const isMaximized = this.isWindowMaximized(win);

    if (isMaximized) {
      const saved = this.windowStates[appId];
      if (saved) {
        win.width = Math.min(saved.w, window.innerWidth);
        win.height = Math.min(saved.h, Math.max(MIN_WINDOW_HEIGHT, safeBottom - menuBarHeight));
        win.x = Math.max(0, Math.min(saved.x, window.innerWidth - win.width));
        win.y = Math.max(menuBarHeight, Math.min(saved.y, safeBottom - win.height));
      }
      return;
    }

    this.windowStates[appId] = { x: win.x, y: win.y, w: win.width, h: win.height };

    if (appId === 'settings') {
      win.y = menuBarHeight;
      win.height = Math.max(MIN_WINDOW_HEIGHT, safeBottom - menuBarHeight);
      this.focusWindow(appId);
      return;
    }

    win.x = 0;
    win.y = menuBarHeight;
    win.width = window.innerWidth;
    win.height = Math.max(MIN_WINDOW_HEIGHT, safeBottom - menuBarHeight);
    this.focusWindow(appId);
  };

  updatePosition = (appId: string, x: number, y: number) => {
    const win = this.windows.find((item) => item.id === appId);
    if (!win) return;
    win.x = x;
    win.y = y;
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
