import { X } from 'lucide-react';

interface FailPageProps {
  onRetry: () => void;
}

export default function FailPage({ onRetry }: FailPageProps) {
  return (
    <div className="w-full h-full bg-[#f5f5f5] flex flex-col">
      <div className="bg-white px-4 pt-12 pb-3 flex items-center justify-center border-b border-[#f0f0f0]">
        <h1 className="text-[17px] font-medium text-[#333]">配网结果</h1>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex flex-col items-center pt-16 pb-8 px-6">
          <div className="w-16 h-16 bg-[#FF3B30] rounded-full flex items-center justify-center mb-4">
            <X className="w-8 h-8 text-white" strokeWidth={3} />
          </div>
          <p className="text-[18px] font-medium text-[#333] mb-1">配网失败</p>
          <p className="text-[13px] text-[#999]">请检查后重试</p>
        </div>

        <div className="mx-4">
          <div className="bg-white rounded-lg px-4 py-4">
            <p className="text-[14px] text-[#333] font-medium mb-3">请检查：</p>
            <div className="space-y-2.5">
              {[
                '设备是否已通电并进入配网模式',
                'Wi-Fi密码是否正确',
                '是否使用 2.4GHz 频段',
                '手机是否靠近设备',
              ].map((text, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="w-[18px] h-[18px] bg-[#f5f5f5] rounded-full flex items-center justify-center text-[11px] text-[#999] shrink-0 mt-px">
                    {i + 1}
                  </span>
                  <span className="text-[13px] text-[#666] leading-5">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white px-4 py-3 pb-8 border-t border-[#f0f0f0]">
        <button onClick={onRetry} className="w-full h-[44px] rounded-lg text-[16px] font-medium bg-[#007AFF] text-white active:bg-[#0066DD]">
          重新配网
        </button>
      </div>
    </div>
  );
}
