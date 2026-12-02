import { ChevronDown, Code2, Cpu, KeyRound, PhoneForwarded } from "lucide-react";
import { useState } from "react";
import type { CallPhase, ClientTokenResponse, DebugLogEntry, DecodedJwtClaims } from "../types/call";

interface HowItWorksSectionProps {
  phase: CallPhase;
  tokenInfo: ClientTokenResponse | null;
  jwtClaims: DecodedJwtClaims | null;
  callId: string | null;
  iceState: string;
  sseState: string;
  logs: DebugLogEntry[];
}

const STEPS = [
  {
    step: "01",
    icon: PhoneForwarded,
    title: "Nhập số điện thoại (VN)",
    description:
      "Người dùng bấm “Gọi thử” và nhập số điện thoại Việt Nam (09x / +84) qua modal chuẩn hóa định dạng E.164.",
  },
  {
    step: "02",
    icon: KeyRound,
    title: "Express Server ký Client JWT",
    description:
      "Backend Node.js Express dùng API Key Secret (sk-...) ký JWT thuật toán HS256 với aud: client-api và call_flow_id.",
  },
  {
    step: "03",
    icon: Cpu,
    title: "WebRTC SDK gọi Voice AI",
    description:
      "Frontend khởi tạo FiretellClient từ @firetell/firetell-client-sdk, thiết lập âm thanh 2 chiều & nhận phụ đề trực tiếp.",
  },
];

export function HowItWorksSection({
  phase,
  tokenInfo,
  jwtClaims,
  callId,
  iceState,
  sseState,
  logs,
}: HowItWorksSectionProps) {
  const [inspectorOpen, setInspectorOpen] = useState(false);

  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="border-t border-[#e5e7eb] bg-[#f8f9fa] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="mb-3 inline-flex items-center rounded-full border border-[#e5e7eb] bg-[#ffffff] px-3 py-1 text-[12px] font-medium text-[#374151]">
            Kiến trúc hoạt động
          </span>
          <h2 id="how-it-works-heading" className="firetell-display-sm text-[#111111]">
            Từ trình duyệt đến Voice AI trong 3 bước bảo mật
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#374151]">
            API Key Secret luôn được giữ an toàn trên Express backend. Trình duyệt chỉ nhận Client
            JWT ngắn hạn để kết nối WebRTC qua <code>@firetell/firetell-client-sdk</code>.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.step}
                className="flex flex-col justify-between rounded-xl border border-[#e5e7eb] bg-[#ffffff] p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] text-[#111111]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="tabular-nums font-mono text-[12px] font-medium text-[#6b7280]">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="text-[17px] font-semibold text-[#111111]">{item.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#374151]">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Layer 3 Progressive Disclosure: Developer Inspector */}
        <div className="mt-10 overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#ffffff]">
          <button
            type="button"
            onClick={() => setInspectorOpen((prev) => !prev)}
            aria-expanded={inspectorOpen}
            className="flex w-full items-center justify-between px-5 py-4 text-left transition hover:bg-[#f8f9fa] cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <Code2 className="h-4 w-4 text-[#111111]" aria-hidden="true" />
              <span className="text-[14px] font-semibold text-[#111111]">
                Developer Inspector (Client JWT Claims &amp; WebRTC Telemetry)
              </span>
            </div>
            <ChevronDown
              className={`h-4 w-4 text-[#6b7280] transition-transform ${
                inspectorOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {inspectorOpen && (
            <div className="grid gap-4 border-t border-[#e5e7eb] bg-[#f8f9fa] p-5 lg:grid-cols-2">
              <div className="space-y-2">
                <h4 className="text-[12px] font-semibold uppercase tracking-wider text-[#6b7280]">
                  Session &amp; JWT Payload
                </h4>
                <pre
                  tabIndex={0}
                  className="overflow-x-auto rounded-lg border border-[#e5e7eb] bg-[#ffffff] p-3.5 font-mono text-[12px] leading-relaxed text-[#111111]"
                >
                  <code>
                    {JSON.stringify(
                      {
                        phase,
                        callId,
                        iceState,
                        sseState,
                        workspaceDomain: tokenInfo?.domain ?? null,
                        callTarget: tokenInfo?.callTarget ?? null,
                        jwtClaims: jwtClaims ?? "Chưa có token — bấm Gọi thử để khởi tạo",
                      },
                      null,
                      2,
                    )}
                  </code>
                </pre>
              </div>

              <div className="space-y-2">
                <h4 className="text-[12px] font-semibold uppercase tracking-wider text-[#6b7280]">
                  SDK Event Log
                </h4>
                <div className="h-56 overflow-y-auto rounded-lg border border-[#e5e7eb] bg-[#ffffff] p-3.5 font-mono text-[12px]">
                  {logs.length === 0 ? (
                    <p className="text-[#6b7280]">
                      Chưa có sự kiện nào. Nhấn “Gọi thử” để theo dõi luồng JWT &amp; WebRTC.
                    </p>
                  ) : (
                    <ul className="space-y-1.5">
                      {logs.map((entry) => (
                        <li
                          key={entry.id}
                          className={
                            entry.level === "error"
                              ? "text-[#991b1b]"
                              : entry.level === "warn"
                                ? "text-[#92400e]"
                                : "text-[#374151]"
                          }
                        >
                          <span className="tabular-nums text-[#6b7280]">[{entry.time}]</span>{" "}
                          {entry.message}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
