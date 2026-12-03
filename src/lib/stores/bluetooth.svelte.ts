class BluetoothState {
  enabled = $state(true);

  toggle = () => {
    this.enabled = !this.enabled;
  };

  setEnabled = (enabled: boolean) => {
    this.enabled = enabled;
  };
}

export const bluetoothState = new BluetoothState();
