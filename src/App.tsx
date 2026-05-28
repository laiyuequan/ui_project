import { useState, useCallback } from 'react';
import ScanPage from './pages/ScanPage';
import WifiPage from './pages/WifiPage';
import ConnectingPage from './pages/ConnectingPage';
import SuccessPage from './pages/SuccessPage';
import FailPage from './pages/FailPage';
import { PageType, BleDevice } from './types';

const pageLabels: Record<PageType, string> = {
  scan: '扫描设备',
  wifi: '输入Wi-Fi密码',
  connecting: '配网中',
  success: '配网成功',
  fail: '配网失败',
};

export default function App() {
  const [page, setPage] = useState<PageType>('scan');
  const [device, setDevice] = useState<BleDevice | null>(null);
  const [ssid, setSsid] = useState('');

  const allPages: PageType[] = ['scan', 'wifi', 'connecting', 'success', 'fail'];

  const onSuccess = useCallback(() => setPage('success'), []);
  const onFail = useCallback(() => setPage('fail'), []);

  const reset = () => {
    setDevice(null);
    setSsid('');
    setPage('scan');
  };

  const renderPage = () => {
    switch (page) {
      case 'scan':
        return (
          <ScanPage onSelect={(d) => { setDevice(d); setPage('wifi'); }} />
        );
      case 'wifi':
        return device ? (
          <WifiPage
            device={device}
            onBack={() => setPage('scan')}
            onStart={(s) => { setSsid(s); setPage('connecting'); }}
          />
        ) : null;
      case 'connecting':
        return device ? (
          <ConnectingPage deviceName={device.name} ssid={ssid} onSuccess={onSuccess} onFail={onFail} />
        ) : null;
      case 'success':
        return device ? (
          <SuccessPage deviceName={device.name} ssid={ssid} onDone={reset} />
        ) : null;
      case 'fail':
        return <FailPage onRetry={reset} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#eee] flex flex-col lg:flex-row items-start justify-center gap-6 p-4 lg:p-8">
      {/* 手机 */}
      <div className="flex flex-col items-center">
        <div className="w-[375px] h-[700px] bg-white rounded-[20px] overflow-hidden shadow-[0_2px_20px_rgba(0,0,0,0.12)] border border-[#d5d5d5] relative">
          <div className="absolute top-0 left-0 right-0 h-11 bg-white z-50 flex items-center justify-between px-5">
            <span className="text-xs text-[#333] font-medium">9:41</span>
            <div className="flex items-center gap-1">
              <svg width="15" height="11" viewBox="0 0 15 11" fill="none"><path d="M1 7.5C2.5 5.5 5 4 7.5 4C10 4 12.5 5.5 14 7.5" stroke="#333" strokeWidth="1.5" strokeLinecap="round"/><path d="M3.5 9.5C4.5 8.5 6 7.5 7.5 7.5C9 7.5 10.5 8.5 11.5 9.5" stroke="#333" strokeWidth="1.5" strokeLinecap="round"/><circle cx="7.5" cy="11" r="1" fill="#333"/></svg>
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none"><rect x="0.5" y="0.5" width="14" height="9" rx="1.5" stroke="#333"/><rect x="15" y="3" width="1" height="4" rx="0.5" fill="#333"/><rect x="2" y="2" width="10" height="6" rx="0.5" fill="#333"/></svg>
            </div>
          </div>
          <div className="w-full h-full">{renderPage()}</div>
        </div>
        <p className="text-xs text-[#999] mt-3">点击界面按钮体验流程</p>
      </div>

      {/* 侧栏 */}
      <div className="w-full lg:w-56 space-y-4">
        <div>
          <h1 className="text-base font-medium text-[#333]">蓝牙配网 · UI稿</h1>
          <p className="text-xs text-[#999] mt-0.5">纯本地配网，无后端交互</p>
        </div>

        {/* 页面切换 */}
        <div className="bg-white rounded-lg border border-[#e5e5e5] overflow-hidden">
          {allPages.map((p) => (
            <button
              key={p}
              onClick={() => {
                if (['wifi', 'connecting', 'success'].includes(p) && !device) {
                  setDevice({ id: '1', name: 'TY-Device-A1B2', rssi: -42, mac: 'AA:BB:CC:DD:EE:01' });
                  setSsid('Xiaomi_Home_5G');
                }
                setPage(p);
              }}
              className={`w-full text-left px-3 py-2.5 text-[13px] border-b border-[#f5f5f5] last:border-0 ${
                page === p ? 'bg-[#EEF3FF] text-[#007AFF] font-medium' : 'text-[#333] hover:bg-[#f9f9f9]'
              }`}
            >
              {pageLabels[p]}
            </button>
          ))}
        </div>

        {/* 流程图 */}
        <div className="bg-white rounded-lg border border-[#e5e5e5] p-3">
          <p className="text-xs text-[#999] mb-2">流程</p>
          {[
            { p: 'scan', label: '扫描蓝牙设备' },
            { p: 'wifi', label: '输入WiFi密码' },
            { p: 'connecting', label: '发送配置到设备' },
            { p: 'success', label: '完成' },
          ].map((item, i, arr) => {
            const idx = allPages.indexOf(page);
            const thisIdx = allPages.indexOf(item.p as PageType);
            const done = thisIdx < idx && page !== 'fail';
            const active = item.p === page;
            return (
              <div key={item.p} className="flex items-center gap-2.5">
                <div className="flex flex-col items-center">
                  <div className={`w-2 h-2 rounded-full ${active ? 'bg-[#007AFF]' : done ? 'bg-[#34C759]' : 'bg-[#ddd]'}`} />
                  {i < arr.length - 1 && <div className={`w-px h-5 ${done ? 'bg-[#34C759]' : 'bg-[#e5e5e5]'}`} />}
                </div>
                <span className={`text-xs pb-4 ${active ? 'text-[#007AFF] font-medium' : done ? 'text-[#34C759]' : 'text-[#999]'}`}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
