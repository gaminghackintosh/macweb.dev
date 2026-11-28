import { getContext, setContext } from 'svelte';

export interface WindowContextValue {
  onClose: () => void;
  onMinimize: () => void;
  onZoom: () => void;
  onFocus: () => void;
  onTitleMouseDown: (event: MouseEvent) => void;
}

const WINDOW_CONTEXT = Symbol('macweb-window');

const defaults: WindowContextValue = {
  onClose: () => {},
  onMinimize: () => {},
  onZoom: () => {},
  onFocus: () => {},
  onTitleMouseDown: () => {}
};

export function provideWindowContext(value: WindowContextValue) {
  setContext(WINDOW_CONTEXT, value);
}

export function useWindowContext(): WindowContextValue {
  return getContext<WindowContextValue>(WINDOW_CONTEXT) ?? defaults;
}
