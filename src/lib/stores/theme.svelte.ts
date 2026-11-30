import { browser } from '$app/environment';

const THEME_TRANSITION_MS = 500;

class ThemeStore {
  isLightTheme = $state(false);
  private transitionTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    if (browser) {
      this.isLightTheme = localStorage.getItem('theme') === 'light';
      this.apply();
    }
  }

  private apply() {
    if (!browser) return;
    const root = document.documentElement;
    root.classList.toggle('light-theme', this.isLightTheme);
    root.classList.toggle('dark-theme', !this.isLightTheme);
    const body = document.body;
    body.classList.toggle('light-theme', this.isLightTheme);
    body.classList.toggle('dark-theme', !this.isLightTheme);
    localStorage.setItem('theme', this.isLightTheme ? 'light' : 'dark');
  }

  private withTransition(update: () => void) {
    if (
      !browser ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      update();
      return;
    }

    const root = document.documentElement;
    root.classList.add('theme-transition');
    // Make sure the transition rules are active before the theme classes flip.
    void root.offsetWidth;
    update();

    if (this.transitionTimer) clearTimeout(this.transitionTimer);
    this.transitionTimer = setTimeout(() => {
      root.classList.remove('theme-transition');
      this.transitionTimer = null;
    }, THEME_TRANSITION_MS);
  }

  toggleTheme = () => {
    this.withTransition(() => {
      this.isLightTheme = !this.isLightTheme;
      this.apply();
    });
  };

  setTheme = (value: boolean) => {
    if (value === this.isLightTheme) return;
    this.withTransition(() => {
      this.isLightTheme = value;
      this.apply();
    });
  };
}

export const theme = new ThemeStore();
