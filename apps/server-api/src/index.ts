import cors from "cors";
import express from "express";
import { getMissingFiretellEnvVars, loadConfig } from "./config/env.js";
import { createClientJwt } from "./services/jwtService.js";
import { normalizeVietnamesePhone } from "./utils/vnPhone.js";

const config = loadConfig();
const app = express();

const allowedOrigins = config.frontendOrigin
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes("*") || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error(`Origin ${origin} is not allowed by CORS`));
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  }),
);

app.use(express.json({ limit: "16kb" }));

app.get("/api/health", (_req, res) => {
  const missing = getMissingFiretellEnvVars(config);
  res.json({
    ok: true,
    service: "firetell-voice-ai-demo-server",
    configured: missing.length === 0,
    missingEnv: missing,
    workspaceDomain: missing.includes("FIRETELL_WORKSPACE_DOMAIN") ? null : config.workspaceDomain,
  });
});

app.post("/api/client-token", (req, res) => {
  const { phoneNumber } = (req.body ?? {}) as { phoneNumber?: unknown };
  const normalized = normalizeVietnamesePhone(typeof phoneNumber === "string" ? phoneNumber : "");

  if (!normalized.valid) {
    res.status(400).json({
      error: "INVALID_PHONE_NUMBER",
      message: normalized.error,
    });
    return;
  }

  const missing = getMissingFiretellEnvVars(config);
  if (missing.length > 0) {
    res.status(500).json({
      error: "MISSING_CONFIG",
      missing,
      message: `Backend chưa cấu hình biến môi trường Firetell: ${missing.join(", ")}. Hãy tạo file apps/server-api/.env từ .env.example.`,
    });
    return;
  }

  try {
    const jwtResult = createClientJwt(config, normalized.digits);

    res.json({
      token: jwtResult.token,
      domain: jwtResult.domain,
      callFlowId: jwtResult.callFlowId,
      callTarget: config.demoCallTo,
      callerNumber: normalized.e164,
      callerDisplay: normalized.formatted,
      subject: jwtResult.subject,
      expiresIn: jwtResult.expiresIn,
    });
  } catch (error) {
    console.error("Failed to sign Client JWT:", error);
    res.status(500).json({
      error: "JWT_SIGN_FAILED",
      message: "Không thể tạo Client JWT trên server. Vui lòng kiểm tra cấu hình API Key.",
    });
  }
});

app.listen(config.port, () => {
  const missing = getMissingFiretellEnvVars(config);
  console.log(`Firetell Voice AI Demo Server listening on http://localhost:${config.port}`);
  if (missing.length > 0) {
    console.warn(
      `[WARN] Missing Firetell credentials in .env: ${missing.join(", ")}. Copy apps/server-api/.env.example to .env and fill in your credentials.`,
    );
  }
});
