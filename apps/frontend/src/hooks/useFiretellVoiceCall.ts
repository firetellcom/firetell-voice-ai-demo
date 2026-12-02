import {
  Call,
  ECallEventName,
  ECallState,
  EClientEventName,
  FiretellClient,
  type ITranscriptionCompletedEvent,
  type ITranscriptionDialogueEvent,
} from "@firetell/firetell-client-sdk";
import { useCallback, useEffect, useRef, useState } from "react";
import { ApiRequestError, requestClientToken } from "../services/voiceDemoApi";
import type {
  CallPhase,
  CallSummaryData,
  ClientTokenResponse,
  DebugLogEntry,
  DecodedJwtClaims,
  TranscriptEntry,
} from "../types/call";

function decodeJwtClaims(token: string): DecodedJwtClaims | null {
  try {
    const parts = token.split(".");
    if (parts.length < 2) return null;
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
    return JSON.parse(atob(padded)) as DecodedJwtClaims;
  } catch {
    return null;
  }
}

function nowTimeLabel(): string {
  return new Date().toLocaleTimeString("vi-VN", { hour12: false });
}

function formatCallErrorMessage(error: unknown): string {
  if (error instanceof ApiRequestError) {
    return error.message;
  }
  if (error instanceof DOMException) {
    if (error.name === "NotAllowedError" || error.name === "PermissionDeniedError") {
      return "Trình duyệt chưa được cấp quyền Microphone. Vui lòng bật quyền Micro cho trang web này và thử lại.";
    }
    if (error.name === "NotFoundError") {
      return "Không tìm thấy thiết bị Microphone trên máy của bạn.";
    }
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "Đã xảy ra lỗi khi thiết lập cuộc gọi Voice AI.";
}

export function useFiretellVoiceCall() {
  const [phase, setPhase] = useState<CallPhase>("idle");
  const [tokenInfo, setTokenInfo] = useState<ClientTokenResponse | null>(null);
  const [jwtClaims, setJwtClaims] = useState<DecodedJwtClaims | null>(null);
  const [callId, setCallId] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [missingEnv, setMissingEnv] = useState<string[]>([]);
  const [durationSeconds, setDurationSeconds] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isOnHold, setIsOnHold] = useState<boolean>(false);
  const [iceState, setIceState] = useState<string>("new");
  const [sseState, setSseState] = useState<string>("disconnected");
  const [transcripts, setTranscripts] = useState<TranscriptEntry[]>([]);
  const [summary, setSummary] = useState<CallSummaryData | null>(null);
  const [logs, setLogs] = useState<DebugLogEntry[]>([]);
  const [audioLevels, setAudioLevels] = useState<{ local: number; remote: number }>({
    local: 0,
    remote: 0,
  });

  const remoteAudioRef = useRef<HTMLAudioElement | null>(null);
  const clientRef = useRef<FiretellClient | null>(null);
  const callRef = useRef<Call | null>(null);
  const runIdRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const levelRafRef = useRef<number | null>(null);
  const localAnalyserRef = useRef<AnalyserNode | null>(null);
  const remoteAnalyserRef = useRef<AnalyserNode | null>(null);

  const appendLog = useCallback((level: DebugLogEntry["level"], message: string) => {
    setLogs((prev) => [
      ...prev.slice(-39),
      {
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        time: nowTimeLabel(),
        level,
        message,
      },
    ]);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimerIfNeeded = useCallback(() => {
    if (timerRef.current !== null) return;
    timerRef.current = window.setInterval(() => {
      setDurationSeconds((prev) => prev + 1);
    }, 1000);
  }, []);

  const stopAudioMeter = useCallback(() => {
    if (levelRafRef.current !== null) {
      window.cancelAnimationFrame(levelRafRef.current);
      levelRafRef.current = null;
    }
    localAnalyserRef.current = null;
    remoteAnalyserRef.current = null;
    if (audioCtxRef.current) {
      void audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setAudioLevels({ local: 0, remote: 0 });
  }, []);

  const attachStreamAnalyser = useCallback((kind: "local" | "remote", stream: MediaStream) => {
    try {
      if (stream.getAudioTracks().length === 0) return;
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        void ctx.resume().catch(() => {});
      }

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.72;
      source.connect(analyser);

      if (kind === "local") {
        localAnalyserRef.current = analyser;
      } else {
        remoteAnalyserRef.current = analyser;
      }

      if (levelRafRef.current === null) {
        const buf = new Uint8Array(analyser.frequencyBinCount);
        const computeLevel = (node: AnalyserNode | null): number => {
          if (!node) return 0;
          node.getByteFrequencyData(buf);
          let sum = 0;
          for (let i = 0; i < buf.length; i += 1) {
            sum += buf[i];
          }
          return Math.min(1, sum / (buf.length * 140));
        };

        const tick = () => {
          setAudioLevels({
            local: computeLevel(localAnalyserRef.current),
            remote: computeLevel(remoteAnalyserRef.current),
          });
          levelRafRef.current = window.requestAnimationFrame(tick);
        };
        levelRafRef.current = window.requestAnimationFrame(tick);
      }
    } catch {
      // Visual audio metering is non-critical; ignore browser restrictions cleanly
    }
  }, []);

  const cleanupSdkInstances = useCallback(() => {
    stopTimer();
    stopAudioMeter();

    if (callRef.current) {
      const activeCall = callRef.current;
      callRef.current = null;
      void activeCall.destroy(false).catch(() => {});
    }

    if (clientRef.current) {
      const activeClient = clientRef.current;
      clientRef.current = null;
      try {
        activeClient.destroy();
      } catch {
        // Ignore cleanup errors
      }
    }

    if (remoteAudioRef.current) {
      remoteAudioRef.current.srcObject = null;
    }
  }, [stopAudioMeter, stopTimer]);

  useEffect(() => {
    return () => {
      runIdRef.current += 1;
      cleanupSdkInstances();
    };
  }, [cleanupSdkInstances]);

  const startDemoCall = useCallback(
    async (phoneNumber: string) => {
      const currentRunId = ++runIdRef.current;
      cleanupSdkInstances();

      setPhase("requesting_token");
      setErrorMessage(null);
      setMissingEnv([]);
      setStatusNote("Đang yêu cầu Client JWT từ Express Server...");
      setDurationSeconds(0);
      setIsMuted(false);
      setIsOnHold(false);
      setCallId(null);
      setIceState("new");
      setSseState("connecting");
      setTranscripts([]);
      setSummary(null);
      setLogs([]);

      appendLog("info", `Gửi số điện thoại (${phoneNumber}) tới Express /api/client-token`);

      try {
        const tokenPayload = await requestClientToken(phoneNumber);
        if (runIdRef.current !== currentRunId) return;

        setTokenInfo(tokenPayload);
        setJwtClaims(decodeJwtClaims(tokenPayload.token));
        appendLog(
          "info",
          `Nhận Client JWT thành công (sub=${tokenPayload.subject}, domain=${tokenPayload.domain})`,
        );

        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error(
            "Trình duyệt không hỗ trợ WebRTC Microphone (navigator.mediaDevices.getUserMedia). Hãy mở trang qua localhost hoặc HTTPS.",
          );
        }

        setPhase("initializing_sdk");
        setStatusNote("Đang khởi tạo Firetell Client SDK & kết nối workspace...");

        const client = new FiretellClient(tokenPayload.token, tokenPayload.domain);
        clientRef.current = client;

        client.events.on(EClientEventName.CONNECTION_STATE, (state: string) => {
          if (runIdRef.current !== currentRunId) return;
          setSseState(state);
          appendLog("info", `SSE stream state: ${state}`);
        });

        client.events.on(EClientEventName.ERROR, (err: unknown) => {
          if (runIdRef.current !== currentRunId) return;
          const msg = err instanceof Error ? err.message : JSON.stringify(err);
          appendLog("error", `Client event error: ${msg}`);
        });

        const session = await client.ready;
        if (runIdRef.current !== currentRunId) {
          client.destroy();
          return;
        }

        appendLog("info", `FiretellClient ready (session=${session.session_id})`);
        setPhase("connecting_call");
        setStatusNote("Đang xin quyền Microphone và khởi tạo cuộc gọi WebRTC...");

        const call = new Call(client, {
          to: tokenPayload.callTarget,
          from: tokenPayload.callerNumber,
          from_name: tokenPayload.callerDisplay,
          isVideo: false,
        });
        callRef.current = call;

        call.on(ECallEventName.LOCAL_STREAM, (stream: MediaStream | null) => {
          if (runIdRef.current !== currentRunId || !stream) return;
          appendLog("info", "Đã kích hoạt luồng âm thanh Microphone (localStream)");
          attachStreamAnalyser("local", stream);
        });

        call.on(ECallEventName.REMOTE_STREAM, (stream: MediaStream | null) => {
          if (runIdRef.current !== currentRunId || !stream) return;
          appendLog("info", "Đã nhận luồng âm thanh từ Voice AI (remoteStream)");
          if (remoteAudioRef.current) {
            remoteAudioRef.current.srcObject = stream;
            void remoteAudioRef.current.play().catch((playErr) => {
              appendLog("warn", `Autoplay audio warning: ${String(playErr)}`);
            });
          }
          attachStreamAnalyser("remote", stream);
        });

        call.on(ECallEventName.MEDIA_STATE, (state: RTCIceConnectionState) => {
          if (runIdRef.current !== currentRunId) return;
          setIceState(state);
          appendLog("info", `WebRTC ICE state: ${state}`);
        });

        call.on(ECallEventName.MUTE, (payload: { muted?: boolean }) => {
          if (runIdRef.current !== currentRunId) return;
          setIsMuted(Boolean(payload?.muted));
        });

        call.on(
          ECallEventName.STATE,
          (payload: { state?: ECallState; reason?: string } | undefined) => {
            if (runIdRef.current !== currentRunId || !payload?.state) return;
            appendLog(
              "info",
              `Call state -> ${payload.state}${payload.reason ? ` (${payload.reason})` : ""}`,
            );

            switch (payload.state) {
              case ECallState.INITIATED:
              case ECallState.TRYING:
                setPhase("connecting_call");
                setStatusNote("Đang kết nối tới tổng đài Voice AI...");
                break;
              case ECallState.RINGING:
                setPhase("ringing");
                setStatusNote("Đang đổ chuông — chờ Voice AI bắt máy...");
                break;
              case ECallState.ANSWERED:
              case ECallState.ACTIVE:
                setIsOnHold(false);
                setPhase("active");
                setStatusNote("Cuộc gọi đang diễn ra trực tiếp với Voice AI");
                startTimerIfNeeded();
                break;
              case ECallState.ONHOLD:
                setIsOnHold(true);
                setPhase("on_hold");
                setStatusNote("Cuộc gọi đang tạm giữ (On Hold)");
                break;
              case ECallState.ENDED:
              case ECallState.CANCEL:
                stopTimer();
                stopAudioMeter();
                setPhase("ended");
                setStatusNote(payload.reason ? `Cuộc gọi đã kết thúc (${payload.reason})` : "Cuộc gọi đã kết thúc");
                break;
              case ECallState.ERROR:
                stopTimer();
                stopAudioMeter();
                setPhase("error");
                setErrorMessage(payload.reason || "Cuộc gọi gặp sự cố kết nối.");
                break;
              default:
                break;
            }
          },
        );

        call.on(ECallEventName.TRANSCRIPTION_DIALOGUE, (dialogue: ITranscriptionDialogueEvent) => {
          if (runIdRef.current !== currentRunId || !dialogue?.text) return;
          const entryId = dialogue.id || `${dialogue.speaker || "voice"}_${dialogue.timestamp || Date.now()}`;
          setTranscripts((prev) => {
            const existingIdx = prev.findIndex((item) => item.id === entryId);
            const nextItem: TranscriptEntry = {
              id: entryId,
              speaker: dialogue.speaker || "Voice AI",
              text: dialogue.text,
              isFinal: Boolean(dialogue.speech_final ?? dialogue.is_final ?? true),
              timestamp: dialogue.timestamp || nowTimeLabel(),
            };
            if (existingIdx >= 0) {
              const copy = [...prev];
              copy[existingIdx] = nextItem;
              return copy;
            }
            return [...prev, nextItem];
          });
        });

        call.on(ECallEventName.TRANSCRIPTION_COMPLETED, (data: ITranscriptionCompletedEvent) => {
          if (runIdRef.current !== currentRunId) return;
          setSummary({
            fullText: data.full_text,
            summary: data.summary,
            sentiment: data.sentiment,
            actionItems: data.action_items,
            durationSeconds: data.duration_seconds,
          });
          appendLog("info", "Đã nhận AI Call Summary sau cuộc gọi");
        });

        await call.start();
        if (runIdRef.current !== currentRunId) {
          void call.destroy(false);
          return;
        }

        setCallId(call.callId);
        appendLog("info", `Đã gửi WebRTC offer (call_id=${call.callId ?? "pending"})`);
      } catch (error) {
        if (runIdRef.current !== currentRunId) return;
        const msg = formatCallErrorMessage(error);
        if (error instanceof ApiRequestError && error.missingEnv?.length) {
          setMissingEnv(error.missingEnv);
        }
        appendLog("error", msg);
        setErrorMessage(msg);
        setPhase("error");
        cleanupSdkInstances();
      }
    },
    [appendLog, attachStreamAnalyser, cleanupSdkInstances, startTimerIfNeeded, stopAudioMeter, stopTimer],
  );

  const hangup = useCallback(async () => {
    const activeCall = callRef.current;
    if (!activeCall) {
      runIdRef.current += 1;
      cleanupSdkInstances();
      setPhase("ended");
      setStatusNote("Đã hủy cuộc gọi.");
      return;
    }
    try {
      appendLog("info", "Người dùng bấm kết thúc cuộc gọi");
      await activeCall.hangup();
    } catch {
      // Ignore hangup error during teardown
    } finally {
      stopTimer();
      stopAudioMeter();
      setPhase("ended");
      setStatusNote("Cuộc gọi đã kết thúc");
    }
  }, [appendLog, cleanupSdkInstances, stopAudioMeter, stopTimer]);

  const toggleMute = useCallback(async () => {
    const activeCall = callRef.current;
    if (!activeCall) return;
    try {
      await activeCall.toggleMute();
      setIsMuted(activeCall.isMuted);
      appendLog("info", activeCall.isMuted ? "Đã tắt Microphone" : "Đã bật Microphone");
    } catch (error) {
      appendLog("warn", `Không thể đổi trạng thái mic: ${String(error)}`);
    }
  }, [appendLog]);

  const toggleHold = useCallback(async () => {
    const activeCall = callRef.current;
    if (!activeCall) return;
    try {
      if (isOnHold) {
        await activeCall.unhold();
        setIsOnHold(false);
        setPhase("active");
        appendLog("info", "Đã tiếp tục cuộc gọi (Unhold)");
      } else {
        await activeCall.onhold();
        setIsOnHold(true);
        setPhase("on_hold");
        appendLog("info", "Đã tạm giữ cuộc gọi (Hold)");
      }
    } catch (error) {
      appendLog("warn", `Không thể thay đổi trạng thái giữ máy: ${String(error)}`);
    }
  }, [appendLog, isOnHold]);

  const sendDtmf = useCallback(
    async (digit: string) => {
      const activeCall = callRef.current;
      if (!activeCall) return;
      try {
        await activeCall.sendDTMF(digit);
        appendLog("info", `Gửi DTMF: ${digit}`);
      } catch (error) {
        appendLog("warn", `Không thể gửi DTMF ${digit}: ${String(error)}`);
      }
    },
    [appendLog],
  );

  const resetCall = useCallback(() => {
    runIdRef.current += 1;
    cleanupSdkInstances();
    setPhase("idle");
    setErrorMessage(null);
    setMissingEnv([]);
    setStatusNote("");
    setCallId(null);
    setDurationSeconds(0);
    setTranscripts([]);
    setSummary(null);
    setIsMuted(false);
    setIsOnHold(false);
  }, [cleanupSdkInstances]);

  return {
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
  };
}
