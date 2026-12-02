import crypto from "node:crypto";
import jwt, { type SignOptions } from "jsonwebtoken";
import type { AppConfig } from "../config/env.js";

export interface ClientJwtResult {
  token: string;
  subject: string;
  domain: string;
  callFlowId: string;
  expiresIn: string;
}

const VALID_SUBJECT_REGEX = /^[a-zA-Z0-9_.-]{1,64}$/;

/**
 * Builds a Firetell Client API compliant `sub` claim from normalized phone digits.
 * Firetell enforces alphanumeric, `_`, `-`, `.` (1-64 chars, no `+` or `@`).
 */
export function buildClientSubject(phoneDigits: string): string {
  const suffix = crypto.randomBytes(3).toString("hex");
  const candidate = `web_${phoneDigits}_${suffix}`.slice(0, 64);

  if (!VALID_SUBJECT_REGEX.test(candidate)) {
    throw new Error(`Invalid subject generated: ${candidate}`);
  }
  return candidate;
}

/**
 * Signs a short-lived Client JWT using HS256 according to Firetell authentication docs:
 * https://firetell.com/docs/developers/getting-started/authentication.md
 */
export function createClientJwt(config: AppConfig, phoneDigits: string): ClientJwtResult {
  const subject = buildClientSubject(phoneDigits);

  const payload = {
    domain: config.workspaceDomain,
    call_flow_id: config.callFlowId,
  };

  const signOptions: SignOptions = {
    algorithm: "HS256",
    expiresIn: config.jwtExpiresIn as SignOptions["expiresIn"],
    issuer: config.apiKeySid,
    subject,
    audience: "client-api",
  };

  const token = jwt.sign(payload, config.apiKeySecret, signOptions);

  return {
    token,
    subject,
    domain: config.workspaceDomain,
    callFlowId: config.callFlowId,
    expiresIn: config.jwtExpiresIn,
  };
}
