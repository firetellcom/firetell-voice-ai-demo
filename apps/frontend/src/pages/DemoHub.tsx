import { ArrowRight, Car, ExternalLink, ShoppingBag } from "lucide-react";
import type { ReactNode } from "react";
import { BROWSER_CALL_ENABLED } from "../featureFlags";

const RIDE_BOOKING_HREF = "#/dat-xe";
const ECOMMERCE_DEMO_URL = "https://ecommerce-ai-demo-vi.firetell.com";

interface DemoOptionCardProps {
  href: string;
  icon: ReactNode;
  iconBg: string;
  tag: string;
  title: string;
  description: string;
  cta: string;
  external?: boolean;
}

function DemoOptionCard({ href, icon, iconBg, tag, title, description, cta, external }: DemoOptionCardProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group flex h-full flex-col gap-5 rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-6 transition hover:border-[#111111] hover:shadow-[0_8px_30px_rgba(17,17,17,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] sm:p-8"
    >
      <div className="flex items-center justify-between">
        <span
          className={`inline-flex h-12 w-12 items-center justify-center rounded-xl text-[#111111] ${iconBg}`}
          aria-hidden="true"
        >
          {icon}
        </span>
        <span className="rounded-full border border-[#e5e7eb] bg-[#f8f9fa] px-3 py-1 text-[12px] font-medium text-[#374151]">
          {tag}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2.5">
        <h2 className="firetell-display-sm text-[#111111]">{title}</h2>
        <p className="text-[15px] leading-relaxed text-[#374151]">{description}</p>
      </div>

      <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#111111]">
        {cta}
        {external ? (
          <ExternalLink className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
        ) : (
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
        )}
        {external && <span className="sr-only">(mở trong tab mới)</span>}
      </span>
    </a>
  );
}

export function DemoHub() {
  return (
    <div className="flex min-h-screen min-h-dvh flex-col bg-[#ffffff] text-[#111111]">
      <header className="h-16 border-b border-[#e5e7eb] bg-[#ffffff]">
        <div className="mx-auto flex h-full max-w-[1360px] items-center gap-3 px-4 sm:px-8">
          <img
            src="/logo/logo_web_light.png"
            alt="Firetell"
            width={550}
            height={196}
            className="h-7 w-auto object-contain sm:h-8"
          />
          <span className="hidden border-l border-[#e5e7eb] pl-3 text-[13px] font-medium text-[#6b7280] sm:inline">
            Trải nghiệm Voice AI
          </span>
        </div>
      </header>

      <main className="flex-1 py-10 sm:py-16 lg:py-20">
        <div className="mx-auto flex max-w-[1080px] flex-col gap-8 px-4 sm:gap-12 sm:px-8">
          <div className="flex flex-col gap-4 text-center">
            <p className="text-[13px] font-medium text-[#6b7280]">Firetell Voice AI · Demo trực tiếp</p>
            <h1 className="firetell-display-xl text-[#111111]">Chọn trải nghiệm Voice Agent</h1>
            <p className="mx-auto max-w-2xl text-[16px] leading-relaxed text-[#374151] sm:text-[17px]">
              Trò chuyện tiếng Việt tự nhiên với trợ lý Voice AI được xây dựng trên hạ tầng thoại của
              Firetell. Chọn một kịch bản bên dưới để bắt đầu.
            </p>
          </div>

          <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
            <DemoOptionCard
              href={RIDE_BOOKING_HREF}
              icon={<Car className="h-6 w-6" />}
              iconBg="bg-[#fed7aa]"
              tag={BROWSER_CALL_ENABLED ? "Gọi trên trình duyệt" : "Gọi qua hotline"}
              title="Đặt xe với Voice Agent"
              description={
                BROWSER_CALL_ENABLED
                  ? "Gọi trực tiếp tới tổng đài AI để đặt xe: nghe – hiểu tiếng Việt, hiển thị phụ đề trực tiếp và tóm tắt cuộc gọi."
                  : "Gọi hotline tới tổng đài AI để đặt xe: nghe – hiểu tiếng Việt tự nhiên và chuyển máy nhân viên khi cần."
              }
              cta="Bắt đầu trải nghiệm"
            />
            <DemoOptionCard
              href={ECOMMERCE_DEMO_URL}
              external
              icon={<ShoppingBag className="h-6 w-6" />}
              iconBg="bg-[#bbf7d0]"
              tag="Thương mại điện tử"
              title="Mua hàng & chốt đơn với Voice Agent"
              description="Trải nghiệm Voice Agent tư vấn sản phẩm, xác nhận thông tin và chốt đơn hàng tự động như nhân viên bán hàng thực thụ."
              cta="Mở trang demo"
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-[#e5e7eb] bg-[#101010] py-8 text-[13px] text-[#a1a1aa]">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-8">
          <img
            src="/logo/logo_web_dark.png"
            alt="Firetell"
            width={550}
            height={196}
            loading="lazy"
            className="h-6 w-auto object-contain"
          />
          <a
            href="https://firetell.com"
            target="_blank"
            rel="noreferrer"
            className="text-[#ffffff] underline-offset-4 hover:underline"
          >
            firetell.com →
          </a>
        </div>
      </footer>
    </div>
  );
}
