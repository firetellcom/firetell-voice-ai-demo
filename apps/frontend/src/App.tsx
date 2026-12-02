import { CheckCircle2, PhoneCall, ShieldCheck, Sparkles, Waves } from "lucide-react";
import { useEffect, useState } from "react";
import { ActiveCallConsole } from "./components/ActiveCallConsole";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { Navbar } from "./components/Navbar";
import { PhoneCallModal } from "./components/PhoneCallModal";
import { VoiceHeroVisual } from "./components/VoiceHeroVisual";
import { useFiretellVoiceCall } from "./hooks/useFiretellVoiceCall";
import { fetchBackendHealth } from "./services/voiceDemoApi";
import type { HealthStatusResponse } from "./types/call";

export function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [health, setHealth] = useState<HealthStatusResponse | null>(null);
  const [healthError, setHealthError] = useState(false);

  const {
    phase,
    tokenInfo,
    jwtClaims,
    callId,
    statusNote,
    errorMessage,
    missingEnv,
    durationSeconds,
    isMuted,
    isOnHold,
    iceState,
    sseState,
    transcripts,
    summary,
    logs,
    audioLevels,
    remoteAudioRef,
    startDemoCall,
    hangup,
    toggleMute,
    toggleHold,
    sendDtmf,
    resetCall,
  } = useFiretellVoiceCall();

  useEffect(() => {
    let active = true;
    fetchBackendHealth()
      .then((data) => {
        if (!active) return;
        setHealth(data);
        setHealthError(false);
      })
      .catch(() => {
        if (!active) return;
        setHealthError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const isCallBusy =
    phase === "requesting_token" ||
    phase === "initializing_sdk" ||
    phase === "connecting_call" ||
    phase === "ringing" ||
    phase === "active" ||
    phase === "on_hold";

  const handlePhoneSubmit = (phoneNumber: string) => {
    setIsModalOpen(false);
    void startDemoCall(phoneNumber);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#ffffff] text-[#111111]">
      {/* Hidden audio element bound to WebRTC remoteStream */}
      <audio ref={remoteAudioRef} autoPlay playsInline className="hidden" />

      <Navbar
        health={health}
        healthError={healthError}
        onStartDemoClick={() => setIsModalOpen(true)}
        isCallBusy={isCallBusy}
      />

      <main className="flex-1">
        {/* Hero & Live Call Stage */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="mx-auto grid max-w-[1360px] items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Intro Copy */}
            <div className="space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e5e7eb] bg-[#f8f9fa] px-3 py-1 text-[13px] font-medium text-[#374151]">
                <span className="h-2 w-2 rounded-full bg-[#ea580c]" aria-hidden="true" />
                <span>Trải nghiệm Voice AI trực tiếp trên trình duyệt</span>
              </div>

              <h1 className="firetell-display-xl text-[#111111]">
                Gọi thử tổng đài Voice AI chỉ với một cú nhấp chuột
              </h1>

              <p className="max-w-xl text-[17px] leading-relaxed text-[#374151]">
                Không cần cài đặt softphone hay ứng dụng riêng. Nhập số điện thoại Việt Nam của bạn,
                hệ thống sẽ cấp <strong>Client JWT</strong> an toàn từ Express backend và kết nối
                cuộc gọi WebRTC hai chiều với trợ lý Voice AI qua{" "}
                <code>@firetell/firetell-client-sdk</code>.
              </p>

              {/* Key Capabilities List */}
              <ul className="space-y-2.5 text-[14px] text-[#374151]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10b981]" aria-hidden="true" />
                  <span>Âm thanh WebRTC độ trễ thấp trực tiếp từ Microphone trình duyệt</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#10b981]" aria-hidden="true" />
                  <span>Xác thực Client JWT (HS256) bảo vệ API Key ở tầng Node.js Express</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Waves className="h-4 w-4 shrink-0 text-[#10b981]" aria-hidden="true" />
                  <span>Hiển thị sóng âm, bàn phím DTMF &amp; phụ đề hội thoại thời gian thực</span>
                </li>
              </ul>

              {/* Primary CTA */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  disabled={isCallBusy}
                  className="firetell-btn-primary h-12 px-6 text-[15px]"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>{isCallBusy ? "Cuộc gọi đang hoạt động..." : "Gọi thử"}</span>
                </button>

                <a
                  href="https://firetell.com/docs/developers/getting-started/authentication"
                  target="_blank"
                  rel="noreferrer"
                  className="firetell-btn-secondary h-12"
                >
                  <Sparkles className="h-4 w-4 text-[#ea580c]" aria-hidden="true" />
                  <span>Tài liệu Client Auth</span>
                </a>
              </div>

              {health && !health.configured && (
                <div className="rounded-xl border border-[#fde68a] bg-[#fffbeb] p-3.5 text-[13px] text-[#92400e]">
                  <strong>Lưu ý cấu hình:</strong> Backend chưa có thông số Firetell trong{" "}
                  <code>apps/server-api/.env</code> ({health.missingEnv.join(", ")}). Bạn vẫn có
                  thể bấm <strong>Gọi thử</strong> để xem luồng modal &amp; API validation.
                </div>
              )}
            </div>

            {/* Right Visual / Active Call Console */}
            <div className="lg:col-span-6">
              {phase === "idle" ? (
                <VoiceHeroVisual onStartDemoClick={() => setIsModalOpen(true)} />
              ) : (
                <ActiveCallConsole
                  phase={phase}
                  tokenInfo={tokenInfo}
                  statusNote={statusNote}
                  errorMessage={errorMessage}
                  missingEnv={missingEnv}
                  durationSeconds={durationSeconds}
                  isMuted={isMuted}
                  isOnHold={isOnHold}
                  transcripts={transcripts}
                  summary={summary}
                  audioLevels={audioLevels}
                  onHangup={hangup}
                  onToggleMute={toggleMute}
                  onToggleHold={toggleHold}
                  onSendDtmf={sendDtmf}
                  onRetrySameNumber={() => {
                    if (tokenInfo?.callerNumber) {
                      void startDemoCall(tokenInfo.callerNumber);
                    }
                  }}
                  onChangeNumber={() => setIsModalOpen(true)}
                  onReset={resetCall}
                />
              )}
            </div>
          </div>
        </section>

        <HowItWorksSection
          phase={phase}
          tokenInfo={tokenInfo}
          jwtClaims={jwtClaims}
          callId={callId}
          iceState={iceState}
          sseState={sseState}
          logs={logs}
        />
      </main>

      <footer className="border-t border-[#e5e7eb] bg-[#101010] py-8 text-[13px] text-[#a1a1aa]">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-8">
          <p>
            Firetell Voice AI Browser Demo · Powered by{" "}
            <code className="text-[#ffffff]">@firetell/firetell-client-sdk</code> &amp; Node.js
            Express
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="https://github.com/firetellcom/firetell-voice-ai-demo"
              target="_blank"
              rel="noreferrer"
              className="text-[#ffffff] underline-offset-4 hover:underline"
            >
              GitHub Repository →
            </a>
            <a
              href="https://firetell.com/docs/developers/getting-started/authentication"
              target="_blank"
              rel="noreferrer"
              className="text-[#ffffff] underline-offset-4 hover:underline"
            >
              Firetell Authentication Docs →
            </a>
          </div>
        </div>
      </footer>

      <PhoneCallModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmitPhone={handlePhoneSubmit}
        isSubmitting={phase === "requesting_token"}
      />
    </div>
  );
}

export default App;
