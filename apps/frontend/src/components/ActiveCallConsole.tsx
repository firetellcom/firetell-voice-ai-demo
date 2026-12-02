import {
  AlertCircle,
  CheckCircle2,
  Grid,
  Loader2,
  Mic,
  MicOff,
  Pause,
  PhoneCall,
  PhoneOff,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
} from "lucide-react";
import { useState } from "react";
import type {
  CallPhase,
  CallSummaryData,
  ClientTokenResponse,
  TranscriptEntry,
} from "../types/call";

interface ActiveCallConsoleProps {
  phase: CallPhase;
  tokenInfo: ClientTokenResponse | null;
  statusNote: string;
  errorMessage: string | null;
  missingEnv: string[];
  durationSeconds: number;
  isMuted: boolean;
  isOnHold: boolean;
  transcripts: TranscriptEntry[];
  summary: CallSummaryData | null;
  audioLevels: { local: number; remote: number };
  onHangup: () => void;
  onToggleMute: () => void;
  onToggleHold: () => void;
  onSendDtmf: (digit: string) => void;
  onRetrySameNumber: () => void;
  onChangeNumber: () => void;
  onReset: () => void;
}

const DTMF_KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];
const BAR_FACTORS = [0.45, 0.72, 0.95, 0.65, 1, 0.78, 0.55, 0.88, 0.6, 0.42];

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = (totalSeconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

function getPhaseBadge(phase: CallPhase): {
  label: string;
  classes: string;
  dotColor: string;
} {
  switch (phase) {
    case "active":
      return {
        label: "Live · Đang trò chuyện",
        classes: "border-[#a7f3d0] bg-[#ecfdf5] text-[#065f46]",
        dotColor: "bg-[#10b981]",
      };
    case "ringing":
      return {
        label: "Đang đổ chuông",
        classes: "border-[#fde68a] bg-[#fffbeb] text-[#92400e]",
        dotColor: "bg-[#f59e0b]",
      };
    case "on_hold":
      return {
        label: "Đang giữ máy",
        classes: "border-[#fde68a] bg-[#fffbeb] text-[#92400e]",
        dotColor: "bg-[#f59e0b]",
      };
    case "requesting_token":
    case "initializing_sdk":
    case "connecting_call":
      return {
        label: "Đang thiết lập kết nối",
        classes: "border-[#fde68a] bg-[#fffbeb] text-[#92400e]",
        dotColor: "bg-[#f59e0b]",
      };
    case "ended":
      return {
        label: "Đã kết thúc",
        classes: "border-[#e5e7eb] bg-[#f3f4f6] text-[#374151]",
        dotColor: "bg-[#6b7280]",
      };
    case "error":
      return {
        label: "Lỗi kết nối",
        classes: "border-[#fecaca] bg-[#fef2f2] text-[#991b1b]",
        dotColor: "bg-[#ef4444]",
      };
    default:
      return {
        label: "Sẵn sàng",
        classes: "border-[#e5e7eb] bg-[#f8f9fa] text-[#374151]",
        dotColor: "bg-[#6b7280]",
      };
  }
}

export function ActiveCallConsole({
  phase,
  tokenInfo,
  statusNote,
  errorMessage,
  missingEnv,
  durationSeconds,
  isMuted,
  isOnHold,
  transcripts,
  summary,
  audioLevels,
  onHangup,
  onToggleMute,
  onToggleHold,
  onSendDtmf,
  onRetrySameNumber,
  onChangeNumber,
  onReset,
}: ActiveCallConsoleProps) {
  const [showKeypad, setShowKeypad] = useState(false);

  const badge = getPhaseBadge(phase);
  const isConnecting =
    phase === "requesting_token" || phase === "initializing_sdk" || phase === "connecting_call";
  const isLiveOrRinging = phase === "ringing" || phase === "active" || phase === "on_hold";
  const isFinished = phase === "ended" || phase === "error";

  const tokenDone = phase !== "requesting_token" && (Boolean(tokenInfo) || isLiveOrRinging);
  const sdkDone =
    phase === "connecting_call" ||
    phase === "ringing" ||
    phase === "active" ||
    phase === "on_hold" ||
    phase === "ended";

  return (
    <div className="firetell-dot-canvas rounded-2xl border border-[#e5e7eb] p-4 sm:p-6">
      <div className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#ffffff] shadow-sm">
        {/* Top Call Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e7eb] px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fed7aa] text-[13px] font-semibold text-[#111111]">
              AI
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[15px] font-semibold text-[#111111]">
                  Firetell Voice AI
                </span>
                <span className="firetell-warm-pill py-0.5 text-[11px]">24/7 AI</span>
              </div>
              <p className="tabular-nums text-[12px] text-[#6b7280]">
                {tokenInfo
                  ? `Số của bạn: ${tokenInfo.callerDisplay} (${tokenInfo.callerNumber})`
                  : "Đang chuẩn bị phiên gọi WebRTC..."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] font-semibold ${badge.classes}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${badge.dotColor}`} aria-hidden="true" />
              <span>{badge.label}</span>
            </span>

            {(phase === "active" || phase === "on_hold" || phase === "ended") && (
              <span className="tabular-nums rounded-full border border-[#e5e7eb] bg-[#f8f9fa] px-2.5 py-1 font-mono text-[12px] font-semibold text-[#111111]">
                {formatDuration(durationSeconds)}
              </span>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="space-y-4 p-4 sm:p-5">
          {/* Connection Setup Steps */}
          {isConnecting && (
            <div className="space-y-3 rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] p-4">
              <div className="flex items-center gap-2 text-[14px] font-semibold text-[#111111]">
                <Loader2 className="h-4 w-4 animate-spin text-[#111111]" aria-hidden="true" />
                <span>{statusNote}</span>
              </div>

              <ol className="space-y-2 text-[13px] text-[#374151]">
                <li className="flex items-center gap-2">
                  {tokenDone ? (
                    <CheckCircle2 className="h-4 w-4 text-[#10b981]" aria-hidden="true" />
                  ) : (
                    <Loader2 className="h-4 w-4 animate-spin text-[#6b7280]" aria-hidden="true" />
                  )}
                  <span>1. Gọi Express Server lấy Client JWT (`aud: client-api`)</span>
                </li>
                <li className="flex items-center gap-2">
                  {sdkDone ? (
                    <CheckCircle2 className="h-4 w-4 text-[#10b981]" aria-hidden="true" />
                  ) : (
                    <span className="h-4 w-4 rounded-full border border-[#d1d5db]" aria-hidden="true" />
                  )}
                  <span>2. Khởi tạo `FiretellClient` &amp; đồng bộ WebRTC ICE servers</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-4 w-4 rounded-full border border-[#d1d5db]" aria-hidden="true" />
                  <span>3. Xin quyền Microphone &amp; kết nối Call Flow Voice AI</span>
                </li>
              </ol>
            </div>
          )}

          {/* Error Display */}
          {phase === "error" && errorMessage && (
            <div
              role="alert"
              className="space-y-3 rounded-xl border border-[#fecaca] bg-[#fef2f2] p-4 text-[13px] text-[#991b1b]"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ef4444]" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-semibold">Không thể thực hiện cuộc gọi</p>
                  <p className="text-[#7f1d1d]">{errorMessage}</p>
                </div>
              </div>

              {missingEnv.length > 0 && (
                <div className="rounded-lg border border-[#fecaca] bg-[#ffffff] p-3 font-mono text-[12px] text-[#111111]">
                  <p className="mb-1 font-sans text-[12px] font-semibold text-[#374151]">
                    Cấu hình cần thiết trong <code>apps/server-api/.env</code>:
                  </p>
                  {missingEnv.map((envKey) => (
                    <div key={envKey}>{envKey}=...</div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Live / Ringing Audio Visualizer */}
          {isLiveOrRinging && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] p-3">
                <div className="mb-2 flex items-center justify-between text-[12px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#111111]">
                    <Volume2 className="h-3.5 w-3.5 text-[#10b981]" aria-hidden="true" />
                    Voice AI Output
                  </span>
                  <span className="text-[#6b7280]">
                    {phase === "ringing" ? "Đang chờ..." : "Âm thanh đến"}
                  </span>
                </div>
                <div className="flex h-9 items-center justify-center gap-1" aria-hidden="true">
                  {BAR_FACTORS.map((factor, idx) => {
                    const level = Math.max(0.16, audioLevels.remote * factor);
                    return (
                      <span
                        key={idx}
                        className="w-1.5 rounded-full bg-[#111111] transition-all duration-75"
                        style={{ height: `${Math.round(level * 30)}px` }}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] p-3">
                <div className="mb-2 flex items-center justify-between text-[12px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#111111]">
                    {isMuted ? (
                      <MicOff className="h-3.5 w-3.5 text-[#ef4444]" aria-hidden="true" />
                    ) : (
                      <Mic className="h-3.5 w-3.5 text-[#111111]" aria-hidden="true" />
                    )}
                    Microphone của bạn
                  </span>
                  <span className={isMuted ? "font-medium text-[#991b1b]" : "text-[#6b7280]"}>
                    {isMuted ? "Đã tắt mic" : "Đang thu âm"}
                  </span>
                </div>
                <div className="flex h-9 items-center justify-center gap-1" aria-hidden="true">
                  {BAR_FACTORS.map((factor, idx) => {
                    const activeLevel = isMuted ? 0.12 : Math.max(0.16, audioLevels.local * factor);
                    return (
                      <span
                        key={idx}
                        className={`w-1.5 rounded-full transition-all duration-75 ${
                          isMuted ? "bg-[#d1d5db]" : "bg-[#10b981]"
                        }`}
                        style={{ height: `${Math.round(activeLevel * 30)}px` }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Call Controls Bar */}
          {(isConnecting || isLiveOrRinging) && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e5e7eb] bg-[#ffffff] p-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={onToggleMute}
                    disabled={!isLiveOrRinging}
                    aria-pressed={isMuted}
                    className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-[13px] font-semibold transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
                      isMuted
                        ? "border-[#111111] bg-[#111111] text-[#ffffff]"
                        : "border-[#e5e7eb] bg-[#f5f5f5] text-[#111111] hover:bg-[#e5e7eb]"
                    }`}
                  >
                    {isMuted ? (
                      <MicOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Mic className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{isMuted ? "Bật mic" : "Tắt mic"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onToggleHold}
                    disabled={phase !== "active" && phase !== "on_hold"}
                    aria-pressed={isOnHold}
                    className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-[13px] font-semibold transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
                      isOnHold
                        ? "border-[#fde68a] bg-[#fffbeb] text-[#92400e]"
                        : "border-[#e5e7eb] bg-[#f5f5f5] text-[#111111] hover:bg-[#e5e7eb]"
                    }`}
                  >
                    {isOnHold ? (
                      <Play className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Pause className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{isOnHold ? "Tiếp tục" : "Giữ máy"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowKeypad((prev) => !prev)}
                    disabled={!isLiveOrRinging}
                    aria-expanded={showKeypad}
                    className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-[13px] font-semibold transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
                      showKeypad
                        ? "border-[#111111] bg-[#111111] text-[#ffffff]"
                        : "border-[#e5e7eb] bg-[#f5f5f5] text-[#111111] hover:bg-[#e5e7eb]"
                    }`}
                  >
                    <Grid className="h-4 w-4" aria-hidden="true" />
                    <span>Bàn phím</span>
                  </button>
                </div>

                {/* Single Red Action: End Call */}
                <button
                  type="button"
                  onClick={onHangup}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#ef4444] px-4 text-[13px] font-semibold text-[#ffffff] transition hover:bg-[#dc2626] cursor-pointer"
                >
                  <PhoneOff className="h-4 w-4" aria-hidden="true" />
                  <span>{isConnecting ? "Hủy kết nối" : "Kết thúc"}</span>
                </button>
              </div>

              {/* Optional DTMF Keypad */}
              {showKeypad && isLiveOrRinging && (
                <div className="rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] p-3">
                  <p className="mb-2 text-[12px] font-medium text-[#6b7280]">
                    Bàn phím DTMF (gửi phím bấm tới IVR / Voice AI)
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {DTMF_KEYS.map((digit) => (
                      <button
                        key={digit}
                        type="button"
                        onClick={() => onSendDtmf(digit)}
                        className="tabular-nums h-10 rounded-lg border border-[#e5e7eb] bg-[#ffffff] text-[14px] font-semibold text-[#111111] transition hover:border-[#111111] hover:bg-[#f5f5f5] cursor-pointer"
                      >
                        {digit}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Live Transcription Feed */}
          {transcripts.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-[13px] font-semibold text-[#111111]">
                  Phụ đề hội thoại trực tiếp
                </h2>
                <span className="text-[11px] text-[#6b7280]">Real-time Speech-to-Text</span>
              </div>
              <div
                aria-live="polite"
                className="max-h-52 space-y-2 overflow-y-auto rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] p-3"
              >
                {transcripts.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-lg border border-[#e5e7eb] bg-[#ffffff] px-3 py-2 text-[13px]"
                  >
                    <div className="mb-0.5 flex items-center justify-between">
                      <span className="font-semibold text-[#111111]">{entry.speaker}</span>
                      <span className="tabular-nums font-mono text-[11px] text-[#6b7280]">
                        {entry.timestamp}
                      </span>
                    </div>
                    <p className={entry.isFinal ? "text-[#374151]" : "italic text-[#6b7280]"}>
                      {entry.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI Copilot Post-Call Summary */}
          {summary && (
            <div className="rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[13px] font-semibold text-[#111111]">
                  <Sparkles className="h-4 w-4 text-[#ea580c]" aria-hidden="true" />
                  <span>Tóm tắt cuộc gọi từ Voice AI</span>
                </div>
                {summary.sentiment && (
                  <span className="rounded-full border border-[#a7f3d0] bg-[#ecfdf5] px-2.5 py-0.5 text-[11px] font-semibold text-[#065f46]">
                    {summary.sentiment}
                  </span>
                )}
              </div>
              {summary.summary && <p className="text-[13px] text-[#374151]">{summary.summary}</p>}
              {summary.actionItems && summary.actionItems.length > 0 && (
                <ul className="mt-2 list-disc space-y-1 pl-4 text-[13px] text-[#374151]">
                  {summary.actionItems.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Post-call / Error Action Footer */}
          {isFinished && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e5e7eb] pt-4">
              <button
                type="button"
                onClick={onReset}
                className="text-[13px] font-medium text-[#6b7280] hover:text-[#111111] cursor-pointer"
              >
                ← Quay lại màn hình giới thiệu
              </button>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={onChangeNumber} className="firetell-btn-secondary h-10">
                  Đổi số điện thoại
                </button>
                {tokenInfo && (
                  <button
                    type="button"
                    onClick={onRetrySameNumber}
                    className="firetell-btn-primary h-10"
                  >
                    {phase === "error" ? (
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{phase === "error" ? "Thử lại" : "Gọi lại"}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
