import assert from "node:assert/strict";
import test from "node:test";
import jwt from "jsonwebtoken";
import type { AppConfig } from "../src/config/env.js";
import { createClientJwt } from "../src/services/jwtService.js";

test("signs HS256 Client JWT with required Firetell claims", () => {
  const config: AppConfig = {
    port: 4000,
    frontendOrigin: "http://localhost:5173",
    apiKeySid: "sid-test123",
    apiKeySecret: "sk-test-secret-key",
    workspaceDomain: "demo.firetell.app",
    callFlowId: "cf_voice_ai_01",
    demoCallTo: "voice-ai",
    jwtExpiresIn: "1h",
  };

  const result = createClientJwt(config, "84901234567");
  assert.equal(result.domain, "demo.firetell.app");
  assert.match(result.subject, /^web_84901234567_[0-9a-f]{6}$/);

  const decoded = jwt.verify(result.token, config.apiKeySecret, {
    algorithms: ["HS256"],
    audience: "client-api",
    issuer: "sid-test123",
  }) as jwt.JwtPayload;

  assert.equal(decoded.domain, "demo.firetell.app");
  assert.equal(decoded.call_flow_id, "cf_voice_ai_01");
  assert.equal(decoded.sub, result.subject);
  assert.equal(decoded.aud, "client-api");
  assert.equal(decoded.iss, "sid-test123");
  assert.equal(typeof decoded.exp, "number");
});
