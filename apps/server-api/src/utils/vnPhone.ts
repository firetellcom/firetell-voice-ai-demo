export interface VnPhoneResult {
  valid: true;
  e164: string;
  national: string;
  formatted: string;
  digits: string;
}

export interface VnPhoneError {
  valid: false;
  error: string;
}

const VN_MOBILE_OR_LANDLINE_NATIONAL_REGEX = /^(0[35789]\d{8}|02\d{9})$/;

/**
 * Formats a normalized Vietnamese national number (starting with 0) for readable display.
 */
function formatNationalNumber(national: string): string {
  if (national.length === 10) {
    return `${national.slice(0, 4)} ${national.slice(4, 7)} ${national.slice(7)}`;
  }
  if (national.length === 11) {
    return `${national.slice(0, 3)} ${national.slice(3, 7)} ${national.slice(7)}`;
  }
  return national;
}

/**
 * Validates and normalizes a Vietnamese phone number from `0...`, `84...`, or `+84...`.
 */
export function normalizeVietnamesePhone(rawInput: string): VnPhoneResult | VnPhoneError {
  if (typeof rawInput !== "string") {
    return { valid: false, error: "Vui lòng nhập số điện thoại Việt Nam hợp lệ." };
  }

  const cleaned = rawInput.trim().replace(/[\s.\-()]/g, "");
  if (!cleaned) {
    return { valid: false, error: "Vui lòng nhập số điện thoại để bắt đầu cuộc gọi." };
  }

  let national = cleaned;
  if (national.startsWith("+84")) {
    national = `0${national.slice(3)}`;
  } else if (national.startsWith("84") && national.length >= 11) {
    national = `0${national.slice(2)}`;
  }

  if (!VN_MOBILE_OR_LANDLINE_NATIONAL_REGEX.test(national)) {
    return {
      valid: false,
      error:
        "Số điện thoại Việt Nam không hợp lệ. Vui lòng nhập 10 số (09x, 08x, 07x, 05x, 03x) hoặc +84...",
    };
  }

  const digits = `84${national.slice(1)}`;
  return {
    valid: true,
    e164: `+${digits}`,
    national,
    formatted: formatNationalNumber(national),
    digits,
  };
}
