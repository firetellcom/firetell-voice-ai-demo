import { CheckCircle2, Globe, Phone, PhoneCall, PhoneForwarded, Waves } from "lucide-react";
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
      {/* Hidden audio element bound to remote voice stream */}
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
                <span>Firetell Voice AI Demo</span>
              </div>

              <h1 className="firetell-display-xl text-[#111111]">
                Trò chuyện trực tiếp cùng Tổng đài Voice AI
              </h1>

              <p className="max-w-xl text-[17px] leading-relaxed text-[#374151]">
                Được xây dựng trên hạ tầng thoại của Firetell, trợ lý Voice AI cho phép bạn gọi
                trực tiếp trên trình duyệt hoặc gọi trực tiếp đến số{" "}
                <a
                  href="tel:02473003845"
                  className="tabular-nums font-semibold text-[#111111] underline decoration-[#d1d5db] underline-offset-4 transition hover:decoration-[#111111]"
                >
                  02473003845
                </a>{" "}
                — trò chuyện tiếng Việt tự nhiên như nhân viên tổng đài thực thụ, hoạt động 24/7.
              </p>

              {/* Key Capabilities List */}
              <ul className="space-y-2.5 text-[14px] text-[#374151]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10b981]" aria-hidden="true" />
                  <span>Nghe – hiểu tiếng Việt tự nhiên, phản hồi mượt mà theo ngữ cảnh</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 shrink-0 text-[#10b981]" aria-hidden="true" />
                  <span>
                    Có thể gọi trực tiếp trên trình duyệt hoặc gọi trực tiếp đến số{" "}
                    <a
                      href="tel:02473003845"
                      className="tabular-nums font-semibold text-[#111111] underline decoration-[#d1d5db] underline-offset-2 hover:decoration-[#111111]"
                    >
                      02473003845
                    </a>
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Waves className="h-4 w-4 shrink-0 text-[#10b981]" aria-hidden="true" />
                  <span>Hiển thị phụ đề trực tiếp và tóm tắt nội dung sau cuộc gọi</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <PhoneForwarded className="h-4 w-4 shrink-0 text-[#10b981]" aria-hidden="true" />
                  <span>Chuyển máy nhân viên theo ngữ cảnh</span>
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
                  <span>{isCallBusy ? "Cuộc gọi đang diễn ra..." : "Gọi thử trên trình duyệt"}</span>
                </button>

                <a href="tel:02473003845" className="firetell-btn-secondary tabular-nums h-12">
                  <Phone className="h-4 w-4 text-[#111111]" aria-hidden="true" />
                  <span>Gọi 02473003845</span>
                </a>
              </div>

              {health && !health.configured && (
                <div className="rounded-xl border border-[#fde68a] bg-[#fffbeb] p-3.5 text-[13px] text-[#92400e]">
                  <strong>Thông báo:</strong> Hệ thống demo đang chờ kết nối tổng đài. Bạn vẫn có
                  thể bấm <strong>Gọi thử ngay</strong> để xem trước giao diện nhập số điện thoại.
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
          <div className="flex flex-wrap items-center gap-3">
            <img
              src="/logo/logo_web_dark.png"
              alt="Firetell"
              width={550}
              height={196}
              loading="lazy"
              className="h-6 w-auto object-contain"
            />
            <span className="hidden text-[#52525b] sm:inline" aria-hidden="true">
              ·
            </span>
            <p>
              Được xây dựng trên hạ tầng thoại của Firetell · Giải pháp Tổng đài AI &amp; Chăm sóc
              Khách hàng Tự động
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="https://firetell.com"
              target="_blank"
              rel="noreferrer"
              className="text-[#ffffff] underline-offset-4 hover:underline"
            >
              firetell.com →
            </a>
            <a
              href="https://github.com/firetellcom/firetell-voice-ai-demo"
              target="_blank"
              rel="noreferrer"
              className="text-[#ffffff] underline-offset-4 hover:underline"
            >
              GitHub Demo →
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
