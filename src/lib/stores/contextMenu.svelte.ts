import type { ContextMenuState, ContextMenuItem } from '$lib/types';

class ContextMenuStore {
  state = $state<ContextMenuState | null>(null);

  open = (event: MouseEvent, items: ContextMenuItem[]) => {
    this.state = { x: event.clientX, y: event.clientY, items };
  };

  close = () => {
    this.state = null;
  };
}

export const contextMenu = new ContextMenuStore();
