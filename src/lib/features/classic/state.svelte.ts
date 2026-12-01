export type ClassicAppId = 'finder' | 'calculator' | 'notes' | 'settings';

export interface ClassicWindowState {
  id: ClassicAppId;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  z: number;
  zoomed: boolean;
  restore?: Pick<ClassicWindowState, 'x' | 'y' | 'width' | 'height'>;
}

interface AppMeta {
  title: string;
  width: number;
  height: number;
}

const APP_META: Record<ClassicAppId, AppMeta> = {
  finder: { title: 'Finder', width: 620, height: 420 },
  calculator: { title: 'Calculator', width: 248, height: 352 },
  notes: { title: 'Notes', width: 460, height: 360 },
  settings: { title: 'Settings', width: 472, height: 386 }
};

class ClassicDesktopStore {
  windows = $state<ClassicWindowState[]>([]);
  activeId = $state<ClassicAppId | null>(null);
  pattern = $state(0);
  use24Hour = $state(false);
  clock = $state(new Date());
  private topZ = 10;

  constructor() {
    this.open('finder');
  }

  open = (id: ClassicAppId) => {
    const existing = this.windows.find((win) => win.id === id);
    if (existing) {
      this.focus(id);
      return;
    }

    const meta = APP_META[id];
    const index = this.windows.length;
    this.windows.push({
      id,
      title: meta.title,
      x: 70 + index * 26,
      y: 46 + index * 22,
      width: meta.width,
      height: meta.height,
      z: ++this.topZ,
      zoomed: false
    });
    this.activeId = id;
  };

  focus = (id: ClassicAppId) => {
    this.activeId = id;
    const win = this.windows.find((item) => item.id === id);
    if (win) win.z = ++this.topZ;
  };

  close = (id: ClassicAppId) => {
    this.windows = this.windows.filter((win) => win.id !== id);
    if (this.activeId === id) {
      this.activeId = this.windows.at(-1)?.id ?? null;
    }
  };

  move = (id: ClassicAppId, x: number, y: number) => {
    const win = this.windows.find((item) => item.id === id);
    if (!win) return;
    win.x = x;
    win.y = y;
  };

  zoom = (id: ClassicAppId) => {
    const win = this.windows.find((item) => item.id === id);
    if (!win) return;

    if (win.zoomed && win.restore) {
      Object.assign(win, win.restore);
      win.restore = undefined;
      win.zoomed = false;
      return;
    }

    win.restore = { x: win.x, y: win.y, width: win.width, height: win.height };
    win.x = 20;
    win.y = 36;
    win.width = Math.max(320, window.innerWidth - 40);
    win.height = Math.max(240, window.innerHeight - 104);
    win.zoomed = true;
  };

  tick = () => {
    this.clock = new Date();
  };
}

export const classicDesktop = new ClassicDesktopStore();
