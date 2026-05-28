import { BleDevice, WifiNetwork } from './types';

export const mockScanDevices: BleDevice[] = [
  { id: '1', name: 'TY-Device-A1B2',  rssi: -42, mac: 'AA:BB:CC:DD:EE:01' },
  { id: '2', name: 'TY-Device-C3D4',  rssi: -61, mac: 'AA:BB:CC:DD:EE:02' },
  { id: '3', name: 'BLE-Device-E5F6', rssi: -79, mac: 'AA:BB:CC:DD:EE:03' },
];

export const mockWifiList: WifiNetwork[] = [
  { ssid: 'Xiaomi_Home_5G', signal: 92, secured: true },
  { ssid: 'Xiaomi_Home', signal: 78, secured: true },
  { ssid: 'TP-LINK_6A3B', signal: 55, secured: true },
  { ssid: 'ChinaNet-abc', signal: 40, secured: true },
  { ssid: 'FREE_WIFI', signal: 25, secured: false },
];
