# Firetell Voice AI Browser Demo — Frontend

Ứng dụng web demo gọi điện trực tiếp với **Firetell Voice AI** trên trình duyệt, xây dựng bằng **Vite**, **React**, **TypeScript**, **Tailwind CSS** và SDK chính thức [`@firetell/firetell-client-sdk`](https://www.npmjs.com/package/@firetell/firetell-client-sdk).

## Tính năng chính

- **Trang giới thiệu & Visual sản phẩm**: Mô tả trực quan luồng kết nối WebRTC từ trình duyệt tới Voice AI Agent.
- **Modal nhập số điện thoại Việt Nam**: Sử dụng `<dialog>` chuẩn HTML5, hỗ trợ định dạng `09x...`, `02x...`, `84...`, `+84...` và chọn nhanh số mẫu.
- **Tích hợp `@firetell/firetell-client-sdk`**:
  - Khởi tạo `FiretellClient(token, domain)` bằng Client JWT lấy từ Express backend.
  - Khởi tạo `new Call(client, { to, from, isVideo: false })` và gọi `call.start()` để kết nối âm thanh WebRTC 2 chiều.
  - Điều khiển trong cuộc gọi: **Mute/Unmute**, **Hold/Unhold**, **Bàn phím DTMF**, **Hang Up**.
  - Đo mức âm thanh theo thời gian thực (Web Audio API) và hiển thị phụ đề hội thoại (`TRANSCRIPTION_DIALOGUE`) cùng tóm tắt sau cuộc gọi (`TRANSCRIPTION_COMPLETED`).
- **Developer Inspector**: Ngăn kiểm tra JWT claims (đã ẩn secret), `call_id`, trạng thái `ICE`/`SSE` và nhật ký sự kiện SDK.

## Cài đặt & Chạy local

> File [.npmrc](./.npmrc) đã cấu hình `@firetell:registry=https://registry.npmjs.org` để cài `@firetell/firetell-client-sdk` từ npmjs.

```bash
npm install
npm run dev
```

Mặc định Vite chạy tại `http://localhost:5173` và proxy toàn bộ request `/api/*` sang Express backend ở `http://localhost:4000` (xem [vite.config.ts](./vite.config.ts)).

## Biến môi trường

Không bắt buộc khi chạy local cùng Vite proxy. Nếu deploy frontend và backend ở hai domain khác nhau, tạo file `.env` từ `.env.example`:

```env
VITE_API_BASE_URL=https://api.yourdomain.com
```

## Scripts

- `npm run dev`: Chạy Vite dev server (`http://localhost:5173`)
- `npm run build`: Kiểm tra TypeScript (`tsc -b`) và build production (`vite build`)
- `npm run preview`: Xem trước bản build production

## Cấu trúc thư mục

```text
src/
├── components/
│   ├── ActiveCallConsole.tsx   # Giao diện cuộc gọi trực tiếp, điều khiển & transcript
│   ├── HowItWorksSection.tsx   # Kiến trúc 3 bước & Developer Inspector
│   ├── Navbar.tsx              # Thanh điều hướng & trạng thái backend
│   ├── PhoneCallModal.tsx      # Modal <dialog> nhập số điện thoại VN
│   └── VoiceHeroVisual.tsx     # Visual mô phỏng cuộc gọi Voice AI khi mới truy cập
├── hooks/
│   └── useFiretellVoiceCall.ts # Quản lý vòng đời FiretellClient, Call & Web Audio API
├── services/
│   └── voiceDemoApi.ts         # Gọi Express backend (/api/health, /api/client-token)
├── types/
│   └── call.ts                 # TypeScript types cho state cuộc gọi & JWT
├── utils/
│   └── vnPhone.ts              # Validate & format số điện thoại Việt Nam
├── App.tsx
├── index.css
└── main.tsx
```
