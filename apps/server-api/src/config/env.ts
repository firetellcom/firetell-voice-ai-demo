import dotenv from "dotenv";

dotenv.config();

export interface AppConfig {
  port: number;
  frontendOrigin: string;
  apiKeySid: string;
  apiKeySecret: string;
  workspaceDomain: string;
  callFlowId: string;
  demoCallTo: string;
  jwtExpiresIn: string;
}

const PLACEHOLDER_VALUES = new Set([
  "",
  "sid-your_api_key_sid",
  "sk-your_api_key_secret",
  "yourcompany.firetell.app",
  "cf_your_call_flow_id",
]);

function normalizeDomain(rawDomain: string): string {
  return rawDomain
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/+$/, "");
}

export function loadConfig(): AppConfig {
  const parsedPort = Number(process.env.PORT ?? "4000");

  return {
    port: Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 4000,
    frontendOrigin: (process.env.FRONTEND_ORIGIN ?? "http://localhost:5273").trim(),
    apiKeySid: (process.env.FIRETELL_API_KEY_SID ?? "").trim(),
    apiKeySecret: (process.env.FIRETELL_API_KEY_SECRET ?? "").trim(),
    workspaceDomain: normalizeDomain(process.env.FIRETELL_WORKSPACE_DOMAIN ?? ""),
    callFlowId: (process.env.FIRETELL_CALL_FLOW_ID ?? "").trim(),
    demoCallTo: (process.env.FIRETELL_DEMO_CALL_TO ?? "voice-ai").trim() || "voice-ai",
    jwtExpiresIn: (process.env.FIRETELL_JWT_EXPIRES_IN ?? "1h").trim() || "1h",
  };
}

export function getMissingFiretellEnvVars(config: AppConfig): string[] {
  const checks: Array<[string, string]> = [
    ["FIRETELL_API_KEY_SID", config.apiKeySid],
    ["FIRETELL_API_KEY_SECRET", config.apiKeySecret],
    ["FIRETELL_WORKSPACE_DOMAIN", config.workspaceDomain],
    ["FIRETELL_CALL_FLOW_ID", config.callFlowId],
  ];

  return checks
    .filter(([, value]) => !value || PLACEHOLDER_VALUES.has(value))
    .map(([name]) => name);
}
