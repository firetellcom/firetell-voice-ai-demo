import { PhoneCall } from "lucide-react";
import type { HealthStatusResponse } from "../types/call";

interface NavbarProps {
  health: HealthStatusResponse | null;
  healthError: boolean;
  onStartDemoClick: () => void;
  isCallBusy: boolean;
}

export function Navbar({ health, healthError, onStartDemoClick, isCallBusy }: NavbarProps) {
  let dotColor = "bg-[#6b7280]";
  let statusLabel = "Đang kiểm tra server...";

  if (healthError) {
    dotColor = "bg-[#ef4444]";
    statusLabel = "Express server offline";
  } else if (health) {
    if (health.configured) {
      dotColor = "bg-[#10b981]";
      statusLabel = health.workspaceDomain
        ? `Sẵn sàng · ${health.workspaceDomain}`
        : "Backend sẵn sàng";
    } else {
      dotColor = "bg-[#f59e0b]";
      statusLabel = "Cần cấu hình .env";
    }
  }

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-[#e5e7eb] bg-[#ffffff]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-3">
          <a href="#" className="flex items-center gap-2.5 text-[#111111]">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#111111] text-[#ffffff]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12.5 2.5C12.5 2.5 17 6.8 17 11.4C17 14.8 14.7 17.6 11.7 18.2C13.1 16.9 13.7 15.1 13.2 13.3C12.7 11.5 11.1 10.4 11.1 10.4C11.1 10.4 10.8 12.6 9.3 14C8.4 14.8 7.5 15.1 7.1 16.5C6.5 14.2 7.2 11.1 9.4 8.7C10.9 7.1 12.5 5.1 12.5 2.5Z"
                  fill="#fb923c"
                />
                <path
                  d="M12 21.5C15.9 21.5 19 18.4 19 14.4C19 11.9 17.8 9.6 16.4 7.8C16.8 9.6 16.4 11.7 15 13.2C13.7 14.6 12.8 16.2 13.4 18.1C13.7 19 14.3 19.6 15 20.1C14.1 21 13.1 21.5 12 21.5Z"
                  fill="#ffffff"
                />
              </svg>
            </span>
            <span className="text-[16px] font-semibold tracking-tight text-[#111111]">
              Firetell
            </span>
          </a>
          <span className="hidden rounded-full border border-[#e5e7eb] bg-[#f8f9fa] px-2.5 py-0.5 text-[12px] font-medium text-[#6b7280] sm:inline-flex">
            Voice AI Browser Demo
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div
            className="hidden h-8 items-center gap-2 rounded-full border border-[#e5e7eb] bg-[#f8f9fa] px-3 text-[13px] font-medium text-[#111111] md:inline-flex"
            title="Trạng thái Express Backend & Firetell API Key"
          >
            <span className={`h-2 w-2 rounded-full ${dotColor}`} aria-hidden="true" />
            <span className="max-w-[240px] truncate">{statusLabel}</span>
          </div>

          <button
            type="button"
            onClick={onStartDemoClick}
            disabled={isCallBusy}
            className="firetell-btn-primary h-9 px-4 text-[13px]"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            <span>Gọi thử</span>
          </button>
        </div>
      </div>
    </header>
  );
}
