import { useState, useEffect, useCallback } from 'react';
import { ChevronRight, Bluetooth } from 'lucide-react';
import { BleDevice } from '../types';
import { mockScanDevices } from '../data';

interface ScanPageProps {
  onSelect: (device: BleDevice) => void;
}

function RssiBars({ rssi }: { rssi: number }) {
  const level = rssi > -50 ? 3 : rssi > -70 ? 2 : 1;
  return (
    <div className="flex items-end gap-[2px]">
      {[1, 2, 3].map(i => (
        <div
          key={i}
          className={`w-[3px] rounded-sm ${i <= level ? 'bg-[#007AFF]' : 'bg-[#ddd]'}`}
          style={{ height: `${4 + i * 3}px` }}
        />
      ))}
    </div>
  );
}

export default function ScanPage({ onSelect }: ScanPageProps) {
  const [scanning, setScanning] = useState(true);
  const [devices, setDevices] = useState<BleDevice[]>([]);

  const startScan = useCallback(() => {
    setDevices([]);
    setScanning(true);
    setTimeout(() => setDevices([mockScanDevices[0]]), 1200);
    setTimeout(() => setDevices(mockScanDevices.slice(0, 2)), 2400);
    setTimeout(() => { setDevices(mockScanDevices); setScanning(false); }, 3800);
  }, []);

  useEffect(() => { startScan(); }, [startScan]);

  return (
    <div className="w-full h-full bg-[#f5f5f5] flex flex-col">
      {/* 顶部 */}
      <div className="bg-white px-4 pt-12 pb-3 flex items-center justify-between border-b border-[#f0f0f0]">
        <h1 className="text-[17px] font-medium text-[#333]">添加设备</h1>
        <button onClick={startScan} className="text-[14px] text-[#007AFF]">重新扫描</button>
      </div>

      {/* 操作提示 */}
      <div className="px-4 pt-4 pb-2">
        <div className="bg-white rounded-lg p-4">
          <div className="flex items-start gap-3">
            <img src="/images/device-reset.png" alt="" className="w-20 h-20 object-contain rounded-lg bg-[#f9f9f9]" />
            <div className="flex-1">
              <div className="text-[14px] text-[#333] font-medium mb-1.5">请先将设备重置</div>
              <div className="text-[12px] text-[#666] leading-[18px]">
                <p>1. 给设备通电</p>
                <p>2. 长按复位键 5 秒</p>
                <p>3. 指示灯快闪即可</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 扫描状态 */}
      <div className="px-4 mt-1 flex-1 overflow-y-auto">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-xs text-[#999]">
            {scanning ? '正在搜索附近蓝牙设备...' : `发现 ${devices.length} 个设备`}
          </span>
          {scanning && (
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-[#007AFF] rounded-full animate-pulse" />
              <div className="w-1.5 h-1.5 bg-[#007AFF] rounded-full animate-pulse [animation-delay:0.2s]" />
              <div className="w-1.5 h-1.5 bg-[#007AFF] rounded-full animate-pulse [animation-delay:0.4s]" />
            </div>
          )}
        </div>

        {devices.length > 0 && (
          <div className="bg-white rounded-lg overflow-hidden">
            {devices.map((device, i) => (
              <button
                key={device.id}
                onClick={() => onSelect(device)}
                className={`w-full flex items-center px-4 py-3.5 active:bg-[#f9f9f9] transition-colors text-left ${
                  i < devices.length - 1 ? 'border-b border-[#f5f5f5]' : ''
                }`}
              >
                <div className="w-9 h-9 bg-[#EEF3FF] rounded-lg flex items-center justify-center mr-3">
                  <Bluetooth className="w-4 h-4 text-[#007AFF]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[15px] text-[#333] truncate">{device.name}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <RssiBars rssi={device.rssi} />
                    <span className="text-[11px] text-[#999]">{device.rssi} dBm</span>
                    <span className="text-[11px] text-[#ddd]">|</span>
                    <span className="text-[11px] text-[#999] truncate">{device.mac}</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#ccc] shrink-0" />
              </button>
            ))}
          </div>
        )}

        {!scanning && devices.length === 0 && (
          <div className="bg-white rounded-lg p-8 flex flex-col items-center">
            <Bluetooth className="w-10 h-10 text-[#ddd] mb-3" />
            <p className="text-[15px] text-[#666] mb-1">未发现设备</p>
            <p className="text-xs text-[#999] text-center">请确保设备已通电并处于配网模式</p>
          </div>
        )}
      </div>
    </div>
  );
}
