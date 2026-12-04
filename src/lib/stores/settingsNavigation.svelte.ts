type SettingsNavigationRequest = {
  section: 'general';
  page: 'information';
  id: number;
};

class SettingsNavigation {
  request = $state<SettingsNavigationRequest | null>(null);
  private nextId = 0;

  openInformation = () => {
    this.request = {
      section: 'general',
      page: 'information',
      id: ++this.nextId
    };
  };

  consume = (id: number) => {
    if (this.request?.id === id) this.request = null;
  };
}

export const settingsNavigation = new SettingsNavigation();
