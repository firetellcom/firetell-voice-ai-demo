import type { ClientTokenResponse, HealthStatusResponse } from "../types/call";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/+$/, "");

export class ApiRequestError extends Error {
  readonly code: string;
  readonly missingEnv?: string[];

  constructor(message: string, code = "REQUEST_FAILED", missingEnv?: string[]) {
    super(message);
    this.name = "ApiRequestError";
    this.code = code;
    this.missingEnv = missingEnv;
  }
}

export async function fetchBackendHealth(): Promise<HealthStatusResponse> {
  const response = await fetch(`${API_BASE_URL}/api/health`);
  if (!response.ok) {
    throw new ApiRequestError(`Backend không phản hồi (HTTP ${response.status})`, "HEALTH_FAILED");
  }
  return response.json() as Promise<HealthStatusResponse>;
}

export async function requestClientToken(phoneNumber: string): Promise<ClientTokenResponse> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/api/client-token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ phoneNumber }),
    });
  } catch {
    throw new ApiRequestError(
      "Không thể kết nối tới hệ thống tổng đài. Vui lòng kiểm tra kết nối mạng hoặc thử lại sau giây lát.",
      "NETWORK_ERROR",
    );
  }

  const data = (await response.json().catch(() => ({}))) as {
    error?: string;
    message?: string;
    missing?: string[];
  };

  if (!response.ok) {
    throw new ApiRequestError(
      data.message || `Không thể lấy Client JWT (HTTP ${response.status})`,
      data.error || "TOKEN_ERROR",
      data.missing,
    );
  }

  return data as ClientTokenResponse;
}
