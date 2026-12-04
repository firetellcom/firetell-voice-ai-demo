import { AlertCircle, Mic, PhoneCall, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { validateVietnamesePhone } from "../utils/vnPhone";

interface PhoneCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitPhone: (phoneNumber: string) => void;
  isSubmitting: boolean;
}

const SAMPLE_NUMBERS = ["0901 234 567", "0987 654 321", "+84 912 345 678"];

export function PhoneCallModal({
  isOpen,
  onClose,
  onSubmitPhone,
  isSubmitting,
}: PhoneCallModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [phoneInput, setPhoneInput] = useState("");
  const [hasBlurred, setHasBlurred] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  // Open / close native <dialog> via showModal()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setErrorText(null);
      setHasBlurred(false);
      dialog.showModal();
      window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Reset returnValue & notify parent on native close (Esc, backdrop, close button)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  // Fallback light-dismiss for browsers without `closedby="any"` (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const handlePhoneChange = (value: string) => {
    setPhoneInput(value);
    if (errorText || hasBlurred) {
      const check = validateVietnamesePhone(value);
      if (check.valid) {
        setErrorText(null);
      } else if (hasBlurred && value.trim().length > 0) {
        setErrorText(check.error);
      } else {
        setErrorText(null);
      }
    }
  };

  const handleBlur = () => {
    setHasBlurred(true);
    if (phoneInput.trim().length === 0) return;
    const check = validateVietnamesePhone(phoneInput);
    setErrorText(check.valid ? null : check.error);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const check = validateVietnamesePhone(phoneInput);
    if (!check.valid) {
      setHasBlurred(true);
      setErrorText(check.error);
      inputRef.current?.focus();
      return;
    }
    setErrorText(null);
    onSubmitPhone(check.e164);
  };

  const describedBy = errorText ? "vn-phone-hint vn-phone-error" : "vn-phone-hint";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="phone-modal-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="w-[calc(100%-1.5rem)] max-w-[460px] rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-0 text-[#111111] shadow-2xl"
    >
      <div className="flex items-start justify-between border-b border-[#e5e7eb] px-5 py-4 sm:px-6 sm:py-5">
        <div>
          <p className="mb-1 text-[13px] font-medium text-[#6b7280]">Trải nghiệm trực tiếp</p>
          <h1 id="phone-modal-title" className="text-[18px] font-semibold sm:text-[20px] tracking-tight text-[#111111]">
            Bắt đầu cuộc gọi với Voice AI
          </h1>
        </div>
        <form method="dialog">
          <button
            type="submit"
            aria-label="Đóng hộp thoại"
            className="flex h-10 w-10 items-center justify-center rounded-lg border sm:h-8 sm:w-8 border-[#e5e7eb] bg-[#ffffff] text-[#6b7280] transition hover:bg-[#f8f9fa] hover:text-[#111111] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4 px-5 py-4 sm:space-y-5 sm:px-6 sm:py-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="vn-phone-input" className="text-[14px] font-semibold text-[#111111]">
            Số điện thoại của bạn <span aria-hidden="true" className="text-[#ef4444]">*</span>
          </label>
          {/* Hint placed above input so autofill popovers never cover it */}
          <span id="vn-phone-hint" className="text-[13px] text-[#6b7280]">
            Nhập số Việt Nam (VD: <code>0901 234 567</code> hoặc <code>+84 901 234 567</code>)
          </span>

          <div className="relative mt-0.5">
            <span
              className="pointer-events-none absolute inset-y-0 left-3 flex items-center gap-1.5 border-r border-[#e5e7eb] pr-2.5 text-[13px] font-medium text-[#374151] tabular-nums"
              aria-hidden="true"
            >
              <span>VN</span>
              <span className="text-[#6b7280]">+84</span>
            </span>
            <input
              ref={inputRef}
              id="vn-phone-input"
              name="phoneNumber"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              enterKeyHint="done"
              required
              autoFocus
              value={phoneInput}
              onChange={(e) => handlePhoneChange(e.target.value)}
              onBlur={handleBlur}
              placeholder="0901 234 567"
              aria-invalid={errorText ? "true" : undefined}
              aria-describedby={describedBy}
              className={`firetell-input tabular-nums h-13 w-full sm:h-12 rounded-lg border bg-[#ffffff] pl-[88px] pr-3 text-[16px] font-medium text-[#111111] placeholder:text-[#898989] focus:border-[#111111] focus:outline-none ${
                errorText ? "border-[#ef4444]" : "border-[#e5e7eb]"
              }`}
            />
          </div>

          {errorText && (
            <p
              id="vn-phone-error"
              role="alert"
              className="mt-1 flex items-start gap-1.5 text-[13px] font-medium text-[#991b1b]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ef4444]" aria-hidden="true" />
              <span>{errorText}</span>
            </p>
          )}
        </div>

        <div className="space-y-2">
          <p className="text-[12px] font-medium text-[#6b7280]">
            Hoặc chọn nhanh số trải nghiệm:
          </p>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_NUMBERS.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => {
                  setPhoneInput(sample);
                  setErrorText(null);
                }}
                className="tabular-nums rounded-full border border-[#e5e7eb] bg-[#f8f9fa] px-3.5 py-2 text-[13px] sm:px-3 sm:py-1 sm:text-[12px] font-medium text-[#374151] transition hover:border-[#111111] hover:text-[#111111] cursor-pointer"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-start gap-2.5 rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] p-3 text-[13px] text-[#374151]">
          <Mic className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" aria-hidden="true" />
          <p>
            Vui lòng bấm <strong>Cho phép (Allow)</strong> quyền <strong>Microphone</strong> khi
            trình duyệt hiển thị thông báo để bắt đầu trò chuyện cùng Trợ lý AI.
          </p>
        </div>

        <div className="flex flex-col-reverse gap-2.5 border-t border-[#e5e7eb] pt-4 sm:flex-row sm:items-center sm:justify-end">
          <button type="button" onClick={onClose} className="firetell-btn-secondary h-11">
            Đóng
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="firetell-btn-primary h-13 px-5 text-[16px] sm:h-11 sm:text-[14px]"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            <span>{isSubmitting ? "Đang kết nối..." : "Gọi ngay"}</span>
          </button>
        </div>
      </form>
    </dialog>
  );
}
