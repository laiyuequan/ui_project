import { Check } from 'lucide-react';

interface SuccessPageProps {
  deviceName: string;
  ssid: string;
  onDone: () => void;
}

export default function SuccessPage({ deviceName, ssid, onDone }: SuccessPageProps) {
  return (
    <div className="w-full h-full bg-[#f5f5f5] flex flex-col">
      <div className="bg-white px-4 pt-12 pb-3 flex items-center justify-center border-b border-[#f0f0f0]">
        <h1 className="text-[17px] font-medium text-[#333]">配网结果</h1>
      </div>

      <div className="flex-1 flex flex-col items-center pt-16 px-6">
        <div className="w-16 h-16 bg-[#34C759] rounded-full flex items-center justify-center mb-4">
          <Check className="w-8 h-8 text-white" strokeWidth={3} />
        </div>
        <p className="text-[18px] font-medium text-[#333] mb-1">配网成功</p>
        <p className="text-[13px] text-[#999] mb-8">Wi-Fi信息已发送至设备</p>

        {/* 信息 */}
        <div className="w-full bg-white rounded-lg overflow-hidden">
          {[
            { label: '设备', value: deviceName },
            { label: 'Wi-Fi', value: ssid },
          ].map((item, i, arr) => (
            <div key={item.label} className={`flex items-center px-4 py-3 ${i < arr.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
              <span className="text-[14px] text-[#999] w-14 shrink-0">{item.label}</span>
              <span className="flex-1 text-[14px] text-[#333] text-right">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white px-4 py-3 pb-8 border-t border-[#f0f0f0] space-y-2.5">
        <button onClick={onDone} className="w-full h-[44px] rounded-lg text-[16px] font-medium bg-[#007AFF] text-white active:bg-[#0066DD]">
          完成
        </button>
      </div>
    </div>
  );
}
