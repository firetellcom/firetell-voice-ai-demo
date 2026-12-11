import { CheckCircle2, Phone, PhoneCall, PhoneForwarded, Waves } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ActiveCallConsole } from "../components/ActiveCallConsole";
import { HowItWorksSection } from "../components/HowItWorksSection";
import { Navbar } from "../components/Navbar";
import { PhoneCallModal } from "../components/PhoneCallModal";
import { VoiceHeroVisual } from "../components/VoiceHeroVisual";
import { BROWSER_CALL_ENABLED, HOTLINE_NUMBER } from "../featureFlags";
import { useFiretellVoiceCall } from "../hooks/useFiretellVoiceCall";
import { fetchBackendHealth } from "../services/voiceDemoApi";
import type { HealthStatusResponse } from "../types/call";

export function RideBookingDemo() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [health, setHealth] = useState<HealthStatusResponse | null>(null);
  const [healthError, setHealthError] = useState(false);
  const [isHeroCtaVisible, setIsHeroCtaVisible] = useState(true);
  const heroCtaRef = useRef<HTMLDivElement | null>(null);
  const callStageRef = useRef<HTMLDivElement | null>(null);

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

  const isIdle = phase === "idle";

  // Mobile: bring the call console into view as soon as a call leaves the idle state
  useEffect(() => {
    if (isIdle) return;
    if (!window.matchMedia("(max-width: 1023px)").matches) return;
    callStageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [isIdle]);

  // Show the sticky mobile CTA only once the hero buttons scroll out of view
  useEffect(() => {
    const target = heroCtaRef.current;
    if (!target || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsHeroCtaVisible(entry.isIntersecting);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // Keep the phone screen awake during a call so the browser doesn't suspend audio
  useEffect(() => {
    if (!isCallBusy || !("wakeLock" in navigator)) return;
    let sentinel: WakeLockSentinel | null = null;
    let released = false;

    const acquire = () => {
      if (released || document.visibilityState !== "visible") return;
      navigator.wakeLock
        .request("screen")
        .then((lock) => {
          if (released) void lock.release();
          else sentinel = lock;
        })
        .catch(() => {
          /* Not supported or denied — non-critical */
        });
    };

    acquire();
    document.addEventListener("visibilitychange", acquire);
    return () => {
      released = true;
      document.removeEventListener("visibilitychange", acquire);
      void sentinel?.release();
    };
  }, [isCallBusy]);

  const openCallModal = BROWSER_CALL_ENABLED ? () => setIsModalOpen(true) : undefined;

  const handlePhoneSubmit = (phoneNumber: string) => {
    setIsModalOpen(false);
    void startDemoCall(phoneNumber);
  };

  return (
    <div className="flex min-h-screen min-h-dvh flex-col bg-[#ffffff] text-[#111111]">
      {/* Hidden audio element bound to remote voice stream */}
      <audio ref={remoteAudioRef} autoPlay playsInline className="hidden" />

      <Navbar
        health={health}
        healthError={healthError}
        onStartDemoClick={openCallModal}
        isCallBusy={isCallBusy}
      />

      <main className="flex-1">
        {/* Hero & Live Call Stage */}
        <section className="py-6 sm:py-16 lg:py-20">
          <div className="mx-auto grid max-w-[1360px] items-center gap-8 px-4 sm:gap-10 sm:px-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Intro Copy */}
            <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-6">
              <p className="text-[13px] font-medium text-[#6b7280]">Firetell Voice AI · Demo trực tiếp</p>

              <h1 className="firetell-display-xl text-[#111111]">
                Trò chuyện trực tiếp cùng Tổng đài Voice AI
              </h1>

              <p className="max-w-xl text-[16px] leading-relaxed text-[#374151] sm:text-[17px]">
                Được xây dựng trên hạ tầng thoại của Firetell, trợ lý Voice AI cho phép bạn{" "}
                {BROWSER_CALL_ENABLED ? "gọi trực tiếp trên trình duyệt hoặc " : ""}gọi trực tiếp
                đến số{" "}
                <a
                  href={`tel:${HOTLINE_NUMBER}`}
                  className="tabular-nums font-semibold text-[#111111] underline decoration-[#d1d5db] underline-offset-4 transition hover:decoration-[#111111]"
                >
                  {HOTLINE_NUMBER}
                </a>{" "}
                — trò chuyện tiếng Việt tự nhiên như nhân viên tổng đài thực thụ, hoạt động 24/7.
              </p>

              {/* Key Capabilities List */}
              <ul className="space-y-2.5 text-[14px] text-[#374151] max-lg:order-last">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10b981]" aria-hidden="true" />
                  <span>Nghe – hiểu tiếng Việt tự nhiên, phản hồi mượt mà theo ngữ cảnh</span>
                </li>
                {BROWSER_CALL_ENABLED && (
                  <li className="flex items-start gap-2.5">
                    <Waves className="mt-0.5 h-4 w-4 shrink-0 text-[#10b981]" aria-hidden="true" />
                    <span>Hiển thị phụ đề trực tiếp và tóm tắt nội dung sau cuộc gọi</span>
                  </li>
                )}
                <li className="flex items-start gap-2.5">
                  <PhoneForwarded className="mt-0.5 h-4 w-4 shrink-0 text-[#10b981]" aria-hidden="true" />
                  <span>Chuyển máy nhân viên theo ngữ cảnh</span>
                </li>
              </ul>

              {/* Primary CTA */}
              <div
                ref={heroCtaRef}
                className="grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center sm:pt-2"
              >
                {BROWSER_CALL_ENABLED && (
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    disabled={isCallBusy}
                    className="firetell-btn-primary h-13 px-6 text-[16px] sm:h-12 sm:text-[15px]"
                  >
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    <span>{isCallBusy ? "Cuộc gọi đang diễn ra..." : "Gọi thử trên trình duyệt"}</span>
                  </button>
                )}

                <a
                  href={`tel:${HOTLINE_NUMBER}`}
                  className={`${
                    BROWSER_CALL_ENABLED
                      ? "firetell-btn-secondary"
                      : "firetell-btn-primary px-6 text-[16px] sm:text-[15px]"
                  } tabular-nums h-13 sm:h-12`}
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Gọi {HOTLINE_NUMBER}</span>
                </a>
              </div>

              {BROWSER_CALL_ENABLED && health && !health.configured && (
                <div className="rounded-xl border border-[#fde68a] bg-[#fffbeb] p-3.5 text-[13px] text-[#92400e]">
                  <strong>Thông báo:</strong> Hệ thống demo đang chờ kết nối tổng đài. Bạn vẫn có
                  thể bấm <strong>Gọi thử ngay</strong> để xem trước giao diện nhập số điện thoại.
                </div>
              )}
            </div>

            {/* Right Visual / Active Call Console */}
            <div
              ref={callStageRef}
              className={`scroll-mt-20 lg:col-span-6 ${isIdle ? "" : "max-lg:order-first"}`}
            >
              {isIdle ? (
                <VoiceHeroVisual onStartDemoClick={openCallModal} />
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

        {BROWSER_CALL_ENABLED && (
          <HowItWorksSection
            phase={phase}
            tokenInfo={tokenInfo}
            jwtClaims={jwtClaims}
            callId={callId}
            iceState={iceState}
            sseState={sseState}
            logs={logs}
          />
        )}
      </main>

      <footer className="border-t border-[#e5e7eb] bg-[#101010] pt-8 pb-28 text-[13px] text-[#a1a1aa] lg:pb-8">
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

      {/* Mobile sticky CTA — visitors arrive via QR code on their phones */}
      {isIdle && !isHeroCtaVisible && (
        <div className="firetell-safe-bottom fixed inset-x-0 bottom-0 z-20 border-t border-[#e5e7eb] bg-[#ffffff]/95 px-4 pt-3 backdrop-blur-xs lg:hidden">
          {BROWSER_CALL_ENABLED ? (
            <div className="grid grid-cols-[1fr_auto] gap-2.5">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="firetell-btn-primary h-12 text-[15px]"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Gọi thử trên trình duyệt</span>
              </button>
              <a
                href={`tel:${HOTLINE_NUMBER}`}
                aria-label={`Gọi ${HOTLINE_NUMBER}`}
                className="firetell-btn-secondary h-12 w-12 px-0"
              >
                <Phone className="h-4 w-4 text-[#111111]" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <a
              href={`tel:${HOTLINE_NUMBER}`}
              className="firetell-btn-primary tabular-nums h-12 w-full text-[15px]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Gọi {HOTLINE_NUMBER}</span>
            </a>
          )}
        </div>
      )}

      <PhoneCallModal
        isOpen={BROWSER_CALL_ENABLED && isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmitPhone={handlePhoneSubmit}
        isSubmitting={phase === "requesting_token"}
      />
    </div>
  );
}

