import { useState } from 'react';
import { ArrowLeft, Wifi, Lock, Eye, EyeOff, ChevronDown, Check } from 'lucide-react';
import { BleDevice, WifiNetwork } from '../types';
import { mockWifiList } from '../data';

interface WifiPageProps {
  device: BleDevice;
  onBack: () => void;
  onStart: (ssid: string, password: string) => void;
}

export default function WifiPage({ device, onBack, onStart }: WifiPageProps) {
  const [selected, setSelected] = useState<WifiNetwork>(mockWifiList[0]);
  const [showList, setShowList] = useState(false);
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  return (
    <div className="w-full h-full bg-[#f5f5f5] flex flex-col">
      <div className="bg-white px-4 pt-12 pb-3 flex items-center gap-3 border-b border-[#f0f0f0]">
        <button onClick={onBack} className="p-0.5 -ml-1">
          <ArrowLeft className="w-[22px] h-[22px] text-[#333]" strokeWidth={1.8} />
        </button>
        <h1 className="flex-1 text-[17px] font-medium text-[#333]">输入Wi-Fi密码</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-4">
        {/* 蓝牙连接状态 */}
        <div className="bg-white rounded-lg px-4 py-3 flex items-center gap-3 mb-4">
          <div className="w-2 h-2 bg-[#34C759] rounded-full shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-[13px] text-[#333] truncate">{device.name}</div>
            <div className="text-[11px] text-[#34C759]">蓝牙已连接</div>
          </div>
        </div>

        {/* WiFi */}
        <div className="bg-white rounded-lg overflow-hidden mb-4">
          <div className="px-4 py-2.5 border-b border-[#f0f0f0]">
            <span className="text-xs text-[#999]">Wi-Fi 网络</span>
          </div>
          <button
            onClick={() => setShowList(!showList)}
            className="w-full flex items-center px-4 py-3.5 active:bg-[#f9f9f9]"
          >
            <Wifi className="w-[18px] h-[18px] text-[#007AFF] mr-3" />
            <span className="flex-1 text-[15px] text-[#333] text-left">{selected.ssid}</span>
            <ChevronDown className={`w-4 h-4 text-[#999] transition-transform ${showList ? 'rotate-180' : ''}`} />
          </button>
          {showList && (
            <div className="border-t border-[#f0f0f0]">
              {mockWifiList.map(w => (
                <button
                  key={w.ssid}
                  onClick={() => { setSelected(w); setShowList(false); }}
                  className="w-full flex items-center px-4 py-3 active:bg-[#f9f9f9] border-b border-[#f5f5f5] last:border-b-0"
                >
                  <Wifi className={`w-4 h-4 mr-3 ${w.signal > 70 ? 'text-[#333]' : w.signal > 40 ? 'text-[#999]' : 'text-[#ccc]'}`} />
                  <span className="flex-1 text-[14px] text-[#333] text-left">{w.ssid}</span>
                  {w.secured && <Lock className="w-3 h-3 text-[#999] mr-2" />}
                  {selected.ssid === w.ssid && <Check className="w-4 h-4 text-[#007AFF]" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 密码 */}
        <div className="bg-white rounded-lg overflow-hidden mb-4">
          <div className="px-4 py-2.5 border-b border-[#f0f0f0]">
            <span className="text-xs text-[#999]">Wi-Fi 密码</span>
          </div>
          <div className="flex items-center px-4 py-1">
            <Lock className="w-[18px] h-[18px] text-[#ccc] mr-3" />
            <input
              type={showPwd ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="请输入Wi-Fi密码"
              className="flex-1 py-3 text-[15px] text-[#333] placeholder:text-[#ccc] outline-none bg-transparent"
            />
            <button onClick={() => setShowPwd(!showPwd)} className="p-1">
              {showPwd ? <EyeOff className="w-[18px] h-[18px] text-[#999]" /> : <Eye className="w-[18px] h-[18px] text-[#999]" />}
            </button>
          </div>
        </div>

        <div className="px-1">
          <p className="text-[11px] text-[#999] leading-[18px]">
            · 仅支持 2.4GHz 频段<br />
            · 不支持需要网页认证的 Wi-Fi
          </p>
        </div>
      </div>

      <div className="bg-white px-4 py-3 pb-8 border-t border-[#f0f0f0]">
        <button
          onClick={() => onStart(selected.ssid, password)}
          disabled={!password}
          className={`w-full h-[44px] rounded-lg text-[16px] font-medium transition-colors ${
            password ? 'bg-[#007AFF] text-white active:bg-[#0066DD]' : 'bg-[#e5e5e5] text-[#999]'
          }`}
        >
          开始配网
        </button>
      </div>
    </div>
  );
}
