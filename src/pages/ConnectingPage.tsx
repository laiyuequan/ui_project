import { useState, useEffect } from 'react';
import { Check } from 'lucide-react';

interface ConnectingPageProps {
  deviceName: string;
  ssid: string;
  onSuccess: () => void;
  onFail: () => void;
}

export default function ConnectingPage({ deviceName, ssid, onSuccess }: ConnectingPageProps) {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    '正在发送Wi-Fi信息...',
    '设备正在连接Wi-Fi...',
    '等待设备确认...',
  ];

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 2500),
      setTimeout(() => setStep(2), 5000),
      setTimeout(() => { setStep(3); setTimeout(onSuccess, 600); }, 7500),
    ];
    const interval = setInterval(() => {
      setProgress(prev => Math.min(prev + 1.4, 100));
    }, 100);
    return () => { timers.forEach(clearTimeout); clearInterval(interval); };
  }, [onSuccess]);

  return (
    <div className="w-full h-full bg-white flex flex-col">
      <div className="px-4 pt-12 pb-3 flex items-center justify-center border-b border-[#f0f0f0]">
        <h1 className="text-[17px] font-medium text-[#333]">正在配网</h1>
      </div>

      <div className="flex-1 flex flex-col items-center pt-12 px-6">
        <div className="text-center mb-8">
          <p className="text-[15px] text-[#333]">{deviceName}</p>
          <p className="text-[13px] text-[#999] mt-1">Wi-Fi: {ssid}</p>
        </div>

        {/* 进度环 */}
        <div className="relative w-28 h-28 mb-10">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke="#f0f0f0" strokeWidth="4" />
            <circle
              cx="50" cy="50" r="42"
              fill="none" stroke="#007AFF" strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 42}
              strokeDashoffset={2 * Math.PI * 42 * (1 - Math.min(progress, 100) / 100)}
              className="transition-all duration-300"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-medium text-[#333]">{Math.min(Math.round(progress), 100)}%</span>
          </div>
        </div>

        {/* 步骤 */}
        <div className="w-full max-w-[240px] space-y-3">
          {steps.map((text, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                i < step ? 'bg-[#34C759]' : i === step ? 'bg-[#007AFF]' : 'bg-[#e5e5e5]'
              }`}>
                {i < step ? (
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                ) : i === step ? (
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                ) : null}
              </div>
              <span className={`text-[13px] ${i <= step ? 'text-[#333]' : 'text-[#ccc]'}`}>{text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-6 py-6 pb-10">
        <p className="text-[11px] text-[#999] text-center">请勿退出当前页面</p>
      </div>
    </div>
  );
}
