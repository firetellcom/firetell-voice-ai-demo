import { ExternalLink, PhoneCall } from "lucide-react";
import type { HealthStatusResponse } from "../types/call";

const GITHUB_REPO_URL = "https://github.com/firetellcom/firetell-voice-ai-demo";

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

          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Xem mã nguồn trên GitHub"
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-[#e5e7eb] bg-[#ffffff] px-3 text-[13px] font-medium text-[#111111] transition hover:bg-[#f8f9fa] sm:inline-flex"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span>GitHub</span>
            <ExternalLink className="h-3 w-3 text-[#6b7280]" aria-hidden="true" />
          </a>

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
