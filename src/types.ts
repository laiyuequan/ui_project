export interface BleDevice {
  id: string;
  name: string;
  rssi: number;
  mac: string;
}

export interface WifiNetwork {
  ssid: string;
  signal: number;
  secured: boolean;
}

export type PageType = 'scan' | 'wifi' | 'connecting' | 'success' | 'fail';
