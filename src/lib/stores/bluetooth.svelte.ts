import type { BluetoothDevice } from '$lib/features/settings/panels/Network/bluetooth.types';

class BluetoothState {
  enabled = $state(true);
  devices = $state<BluetoothDevice[]>([
    { id: 1, name: 'AirPods Pro', type: 'headphones', connected: false, battery: 40, model: 'AirPods Pro', modelNumber: 'A2698', serial: 'LN6T0330R9', firmware: '9B47' },
    { id: 2, name: 'UGREEN KB 3.0', type: 'keyboard', connected: true }
  ]);
  nearby = $state<BluetoothDevice[]>([
    { id: 101, name: 'Car Stereo', type: 'generic', connected: false },
    { id: 102, name: 'Living Room TV', type: 'generic', connected: false }
  ]);

  setEnabled = (enabled: boolean) => {
    this.enabled = enabled;
    if (!enabled) this.devices = this.devices.map((device) => ({ ...device, connected: false }));
  };

  toggle = () => this.setEnabled(!this.enabled);

  toggleConnection = (id: number) => {
    if (!this.enabled) return;
    this.devices = this.devices.map((device) =>
      device.id === id ? { ...device, connected: !device.connected } : device
    );
  };

  pair = (id: number) => {
    if (!this.enabled || this.devices.some((device) => device.id === id)) return;
    const device = this.nearby.find((item) => item.id === id);
    if (!device) return;
    this.devices = [...this.devices, { ...device, connected: true }];
    this.nearby = this.nearby.filter((item) => item.id !== id);
  };

  update = (id: number, patch: Partial<Pick<BluetoothDevice, 'name' | 'connectionMode'>>) => {
    this.devices = this.devices.map((device) => device.id === id ? { ...device, ...patch } : device);
  };

  forget = (id: number) => {
    const device = this.devices.find((item) => item.id === id);
    if (!device) return;
    this.devices = this.devices.filter((item) => item.id !== id);
    if (!this.nearby.some((item) => item.id === id)) {
      this.nearby = [...this.nearby, { ...device, connected: false }];
    }
  };
}

export const bluetoothState = new BluetoothState();
