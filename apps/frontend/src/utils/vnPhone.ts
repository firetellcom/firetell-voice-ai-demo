export interface NormalizedVnPhone {
  valid: true;
  e164: string;
  national: string;
  formatted: string;
}

export interface InvalidVnPhone {
  valid: false;
  error: string;
}

const VN_NATIONAL_REGEX = /^(0[35789]\d{8}|02\d{9})$/;

export function formatVnPhoneDisplay(national: string): string {
  if (national.length === 10) {
    return `${national.slice(0, 4)} ${national.slice(4, 7)} ${national.slice(7)}`;
  }
  if (national.length === 11) {
    return `${national.slice(0, 3)} ${national.slice(3, 7)} ${national.slice(7)}`;
  }
  return national;
}

export function validateVietnamesePhone(raw: string): NormalizedVnPhone | InvalidVnPhone {
  const cleaned = raw.trim().replace(/[\s.\-()]/g, "");
  if (!cleaned) {
    return { valid: false, error: "Vui lòng nhập số điện thoại Việt Nam." };
  }

  let national = cleaned;
  if (national.startsWith("+84")) {
    national = `0${national.slice(3)}`;
  } else if (national.startsWith("84") && national.length >= 11) {
    national = `0${national.slice(2)}`;
  }

  if (!VN_NATIONAL_REGEX.test(national)) {
    return {
      valid: false,
      error: "Số điện thoại chưa đúng định dạng VN (VD: 0901 234 567 hoặc +84 901 234 567).",
    };
  }

  return {
    valid: true,
    e164: `+84${national.slice(1)}`,
    national,
    formatted: formatVnPhoneDisplay(national),
  };
}
