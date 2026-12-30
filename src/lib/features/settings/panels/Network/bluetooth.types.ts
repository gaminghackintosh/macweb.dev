export type DeviceType = 'headphones' | 'keyboard' | 'mouse' | 'generic';

export interface BluetoothDevice {
  id: number;
  name: string;
  type: DeviceType;
  connected: boolean;
  battery?: number;
  model?: string;
  modelNumber?: string;
  serial?: string;
  firmware?: string;
  connectionMode?: 'automatic' | 'last-used';
}
