export type CallPhase =
  | "idle"
  | "requesting_token"
  | "initializing_sdk"
  | "connecting_call"
  | "ringing"
  | "active"
  | "on_hold"
  | "ended"
  | "error";

export interface ClientTokenResponse {
  token: string;
  domain: string;
  callFlowId: string;
  callTarget: string;
  callerNumber: string;
  callerDisplay: string;
  subject: string;
  expiresIn: string;
}

export interface HealthStatusResponse {
  ok: boolean;
  service: string;
  configured: boolean;
  missingEnv: string[];
  workspaceDomain: string | null;
}

export interface TranscriptEntry {
  id: string;
  speaker: string;
  text: string;
  isFinal: boolean;
  timestamp: string;
}

export interface CallSummaryData {
  fullText?: string;
  summary?: string | null;
  sentiment?: string | null;
  actionItems?: string[];
  durationSeconds?: number;
}

export interface DebugLogEntry {
  id: string;
  time: string;
  level: "info" | "warn" | "error";
  message: string;
}

export interface DecodedJwtClaims {
  iss?: string;
  aud?: string;
  sub?: string;
  domain?: string;
  call_flow_id?: string;
  exp?: number;
}
