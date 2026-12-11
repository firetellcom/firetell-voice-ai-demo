import { ExternalLink, Phone, PhoneCall } from "lucide-react";
import { HOTLINE_NUMBER } from "../featureFlags";
import type { HealthStatusResponse } from "../types/call";

const GITHUB_REPO_URL = "https://github.com/firetellcom/firetell-voice-ai-demo";

interface NavbarProps {
  health: HealthStatusResponse | null;
  healthError: boolean;
  /** Bỏ trống để ẩn nút gọi trên trình duyệt và hiển thị nút gọi hotline */
  onStartDemoClick?: () => void;
  isCallBusy: boolean;
}

export function Navbar({ health, healthError, onStartDemoClick, isCallBusy }: NavbarProps) {
  let dotColor = "bg-[#6b7280]";
  let statusLabel = "Đang kiểm tra kết nối...";

  if (healthError) {
    dotColor = "bg-[#ef4444]";
    statusLabel = "Tạm gián đoạn kết nối";
  } else if (health) {
    if (health.configured) {
      dotColor = "bg-[#10b981]";
      statusLabel = "Tổng đài AI sẵn sàng";
    } else {
      dotColor = "bg-[#f59e0b]";
      statusLabel = "Chờ cấu hình tổng đài";
    }
  }

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-[#e5e7eb] bg-[#ffffff]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-3">
          <a href="#/" aria-label="Về trang chọn demo" className="flex items-center">
            <img
              src="/logo/logo_web_light.png"
              alt="Firetell"
              width={550}
              height={196}
              className="h-7 w-auto object-contain sm:h-8"
            />
          </a>
          <span className="hidden border-l border-[#e5e7eb] pl-3 text-[13px] font-medium text-[#6b7280] sm:inline">
            Trải nghiệm Voice AI
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`h-2.5 w-2.5 rounded-full md:hidden ${dotColor}`}
            role="img"
            aria-label={statusLabel}
            title={statusLabel}
          />
          <div
            className="hidden h-8 items-center gap-2 rounded-full border border-[#e5e7eb] bg-[#f8f9fa] px-3 text-[13px] font-medium text-[#111111] md:inline-flex"
            title="Trạng thái tổng đài Firetell Voice AI"
          >
            <span className={`h-2 w-2 rounded-full ${dotColor}`} aria-hidden="true" />
            <span className="max-w-[220px] truncate">{statusLabel}</span>
          </div>

          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Xem mã nguồn mở trên GitHub"
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-[#e5e7eb] bg-[#ffffff] px-3 text-[13px] font-medium text-[#111111] transition hover:bg-[#f8f9fa] sm:inline-flex"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span>Mã nguồn</span>
            <ExternalLink className="h-3 w-3 text-[#6b7280]" aria-hidden="true" />
          </a>

          {onStartDemoClick ? (
            <button
              type="button"
              onClick={onStartDemoClick}
              disabled={isCallBusy}
              className="firetell-btn-primary h-10 px-4 text-[14px] sm:h-9 sm:text-[13px]"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Gọi thử</span>
            </button>
          ) : (
            <a
              href={`tel:${HOTLINE_NUMBER}`}
              aria-label={`Gọi ${HOTLINE_NUMBER}`}
              className="firetell-btn-primary h-10 px-4 text-[14px] sm:h-9 sm:text-[13px]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Gọi hotline</span>
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
