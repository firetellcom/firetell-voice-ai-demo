import { ArrowRight, Bot, Headphones, Mic, PhoneCall, Smartphone, Sparkles } from "lucide-react";

interface VoiceHeroVisualProps {
  onStartDemoClick: () => void;
}

const WAVE_HEIGHTS = [35, 68, 92, 54, 80, 100, 62, 40, 74, 88, 48, 66, 94, 52, 38, 70];

export function VoiceHeroVisual({ onStartDemoClick }: VoiceHeroVisualProps) {
  return (
    <div className="firetell-dot-canvas relative rounded-2xl border border-[#e5e7eb] p-4 sm:p-6">
      {/* Main Voice AI Assistant Preview Card */}
      <div className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#ffffff] shadow-sm">
        {/* Card Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e7eb] bg-[#ffffff] px-4 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fed7aa] text-[13px] font-semibold text-[#111111]">
              AI
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[14px] font-semibold text-[#111111]">
                  Trợ lý AI Firetell
                </span>
                <span className="firetell-warm-pill py-0.5 text-[11px]">24/7 AI</span>
              </div>
              <p className="text-[12px] text-[#6b7280]">
                Hạ tầng thoại Firetell · Hotline:{" "}
                <a
                  href="tel:02473003845"
                  className="tabular-nums font-medium text-[#111111] underline decoration-[#d1d5db] underline-offset-2 hover:decoration-[#111111]"
                >
                  02473003845
                </a>
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#a7f3d0] bg-[#ecfdf5] px-2.5 py-1 text-[12px] font-semibold text-[#065f46]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" aria-hidden="true" />
            Sẵn sàng tiếp nhận
          </span>
        </div>

        {/* End-User Journey Strip */}
        <div className="border-b border-[#f3f4f6] bg-[#f8f9fa] px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-medium text-[#374151]">
            <div className="flex items-center gap-1.5 rounded-md border border-[#e5e7eb] bg-[#ffffff] px-2.5 py-1.5">
              <Smartphone className="h-3.5 w-3.5 text-[#111111]" aria-hidden="true" />
              <span>1. Nhập số ĐT</span>
            </div>
            <ArrowRight className="h-3.5 w-3.5 text-[#898989]" aria-hidden="true" />
            <div className="flex items-center gap-1.5 rounded-md border border-[#e5e7eb] bg-[#ffffff] px-2.5 py-1.5">
              <Mic className="h-3.5 w-3.5 text-[#111111]" aria-hidden="true" />
              <span>2. Bật Micro</span>
            </div>
            <ArrowRight className="h-3.5 w-3.5 text-[#898989]" aria-hidden="true" />
            <div className="flex items-center gap-1.5 rounded-md border border-[#e5e7eb] bg-[#ffffff] px-2.5 py-1.5">
              <Bot className="h-3.5 w-3.5 text-[#ea580c]" aria-hidden="true" />
              <span>3. Nói chuyện với AI</span>
            </div>
          </div>
        </div>

        {/* Voice Waveform & Sample Conversation */}
        <div className="space-y-4 p-4 sm:p-5">
          <div className="rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] p-3.5">
            <div className="mb-2 flex items-center justify-between text-[12px] text-[#6b7280]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#111111]">
                <Headphones className="h-3.5 w-3.5 text-[#10b981]" aria-hidden="true" />
                Giọng nói tự nhiên như nhân viên tổng đài
              </span>
              <span className="text-[11px] font-medium text-[#6b7280]">Tiếng Việt · 24/7</span>
            </div>
            <div className="flex h-11 items-center justify-center gap-1.5" aria-hidden="true">
              {WAVE_HEIGHTS.map((height, index) => (
                <span
                  key={index}
                  className="wave-bar-idle w-1.5 rounded-full bg-[#111111]"
                  style={{
                    height: `${Math.round(height * 0.36)}px`,
                    animationDelay: `${(index % 6) * 140}ms`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Sample Vietnamese Dialogue Preview */}
          <div className="space-y-2.5 text-[13px]">
            <div className="rounded-lg border border-[#e5e7eb] bg-[#ffffff] p-3">
              <div className="mb-1 flex items-center justify-between">
                <span className="font-semibold text-[#111111]">Trợ lý AI Firetell</span>
                <span className="tabular-nums font-mono text-[11px] text-[#6b7280]">00:02</span>
              </div>
              <p className="text-[#374151]">
                “Xin chào anh/chị đã ghé thăm gian hàng Firetell! Em có thể tư vấn giải pháp tổng
                đài Voice AI hoặc đặt lịch demo riêng cho doanh nghiệp mình ngay bây giờ ạ.”
              </p>
            </div>

            <div className="ml-6 rounded-lg border border-[#e5e7eb] bg-[#f5f5f5] p-3">
              <div className="mb-1 flex items-center justify-between">
                <span className="font-semibold text-[#111111]">Khách tham quan</span>
                <span className="tabular-nums font-mono text-[11px] text-[#6b7280]">00:08</span>
              </div>
              <p className="text-[#374151]">
                “Chào bạn, bên mình nhận hơn 1.000 cuộc gọi CSKH mỗi ngày thì Voice AI hỗ trợ như
                thế nào?”
              </p>
            </div>
          </div>

          {/* Bottom Action Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] px-3.5 py-3">
            <div className="flex items-center gap-2 text-[12px] text-[#374151]">
              <Sparkles className="h-4 w-4 shrink-0 text-[#ea580c]" aria-hidden="true" />
              <span>
                Gọi trên trình duyệt hoặc số{" "}
                <a
                  href="tel:02473003845"
                  className="tabular-nums font-semibold text-[#111111] underline decoration-[#d1d5db] underline-offset-2 hover:decoration-[#111111]"
                >
                  02473003845
                </a>
              </span>
            </div>
            <button
              type="button"
              onClick={onStartDemoClick}
              className="firetell-btn-primary h-9 px-3.5 text-[13px]"
            >
              <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Gọi thử ngay</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
