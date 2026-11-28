import { browser } from '$app/environment';

class ThemeStore {
  isLightTheme = $state(false);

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

  toggleTheme = () => {
    this.isLightTheme = !this.isLightTheme;
    this.apply();
  };

  setTheme = (value: boolean) => {
    this.isLightTheme = value;
    this.apply();
  };
}

export const theme = new ThemeStore();
