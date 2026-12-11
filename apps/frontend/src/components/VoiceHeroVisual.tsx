import { Phone, PhoneCall } from "lucide-react";
import { BROWSER_CALL_ENABLED, HOTLINE_NUMBER } from "../featureFlags";

interface VoiceHeroVisualProps {
  /** Bỏ trống để chỉ hiển thị nút gọi hotline */
  onStartDemoClick?: () => void;
}

const SAMPLE_TRANSCRIPT = [
  {
    time: "00:02",
    speaker: "Trợ lý AI",
    text: "Xin chào anh/chị đã ghé thăm gian hàng Firetell! Em có thể tư vấn giải pháp tổng đài Voice AI hoặc đặt lịch demo riêng cho doanh nghiệp mình ngay bây giờ ạ.",
  },
  {
    time: "00:08",
    speaker: "Khách hàng",
    text: "Chào bạn, bên mình nhận hơn 1.000 cuộc gọi CSKH mỗi ngày thì Voice AI hỗ trợ như thế nào?",
  },
];

const SPECS = [
  { label: "Ngôn ngữ", value: "Tiếng Việt" },
  { label: "Hoạt động", value: "24/7" },
  { label: "Kênh gọi", value: BROWSER_CALL_ENABLED ? "Web · Hotline" : "Hotline" },
  { label: "Sau cuộc gọi", value: "Phụ đề & tóm tắt" },
];

export function VoiceHeroVisual({ onStartDemoClick }: VoiceHeroVisualProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#ffffff] shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.08)]">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 border-b border-[#e5e7eb] px-5 py-4">
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-[#111111]">Trợ lý AI Firetell</p>
          <p className="truncate text-[12px] text-[#6b7280]">Tổng đài Voice AI · vi-VN</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-2 text-[13px] font-medium text-[#065f46]">
          <span className="h-2 w-2 rounded-full bg-[#10b981]" aria-hidden="true" />
          Trực tuyến
        </span>
      </div>

      {/* Sample transcript */}
      <div className="px-5">
        <p className="pt-4 pb-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#6b7280]">
          Ví dụ hội thoại
        </p>
        <ol className="divide-y divide-[#f3f4f6]">
          {SAMPLE_TRANSCRIPT.map((line) => (
            <li key={line.time} className="grid grid-cols-[44px_1fr] gap-3 py-3.5">
              <span className="tabular-nums pt-px font-mono text-[12px] text-[#898989]">
                {line.time}
              </span>
              <div>
                <p className="text-[12px] font-semibold text-[#111111]">{line.speaker}</p>
                <p className="mt-0.5 text-[14px] leading-relaxed text-[#374151]">{line.text}</p>
              </div>
            </li>
          ))}
          <li className="grid grid-cols-[44px_1fr] gap-3 py-3.5">
            <span className="tabular-nums pt-px font-mono text-[12px] text-[#898989]">00:11</span>
            <div className="flex items-center gap-2.5">
              <p className="text-[12px] font-semibold text-[#111111]">Trợ lý AI</p>
              <span className="flex h-3 items-center gap-0.75" aria-hidden="true">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className="wave-bar-idle h-3 w-0.75 rounded-full bg-[#9ca3af]"
                    style={{ animationDelay: `${i * 140}ms` }}
                  />
                ))}
              </span>
              <span className="text-[12px] text-[#6b7280]">đang trả lời</span>
            </div>
          </li>
        </ol>
      </div>

      {/* Specs */}
      <dl className="grid grid-cols-2 border-t border-[#e5e7eb] sm:grid-cols-4">
        {SPECS.map((spec, idx) => (
          <div
            key={spec.label}
            className={`border-[#e5e7eb] px-5 py-3.5 ${idx % 2 === 0 ? "border-r" : ""} ${
              idx < 2 ? "border-b sm:border-b-0" : ""
            } ${idx === 1 ? "sm:border-r" : ""}`}
          >
            <dt className="text-[12px] text-[#6b7280]">{spec.label}</dt>
            <dd className="mt-0.5 text-[13px] font-semibold text-[#111111]">{spec.value}</dd>
          </div>
        ))}
      </dl>

      {/* Action */}
      <div className="flex flex-col gap-3 border-t border-[#e5e7eb] bg-[#fafafa] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        {onStartDemoClick ? (
          <>
            <p className="text-[13px] text-[#6b7280]">
              Hoặc gọi hotline{" "}
              <a
                href={`tel:${HOTLINE_NUMBER}`}
                className="tabular-nums font-semibold text-[#111111] underline decoration-[#d1d5db] underline-offset-2 hover:decoration-[#111111]"
              >
                {HOTLINE_NUMBER}
              </a>
            </p>
            <button
              type="button"
              onClick={onStartDemoClick}
              className="firetell-btn-primary h-11 w-full px-4 text-[14px] sm:h-10 sm:w-auto sm:text-[13px]"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Bắt đầu cuộc gọi</span>
            </button>
          </>
        ) : (
          <>
            <p className="text-[13px] text-[#6b7280]">Gọi hotline để trò chuyện với trợ lý AI</p>
            <a
              href={`tel:${HOTLINE_NUMBER}`}
              className="firetell-btn-primary tabular-nums h-11 w-full px-4 text-[14px] sm:h-10 sm:w-auto sm:text-[13px]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Gọi {HOTLINE_NUMBER}</span>
            </a>
          </>
        )}
      </div>
    </div>
  );
}
