class WifiState {
  enabled = $state(true);
  connectedName = $state<string | null>(null);

  toggle = () => {
    this.enabled = !this.enabled;
  };

  setConnected = (name: string | null) => {
    this.connectedName = name;
  };
}

export const wifiState = new WifiState();
