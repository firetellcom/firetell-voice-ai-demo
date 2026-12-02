# Firetell Voice AI Browser Demo

Dự án demo gọi điện trực tiếp với **Firetell Voice AI** ngay trên trình duyệt bằng WebRTC — người dùng truy cập trang giới thiệu, bấm **"Gọi thử"**, nhập số điện thoại Việt Nam, hệ thống tự động lấy **Client JWT** từ Express backend, khởi tạo [`@firetell/firetell-client-sdk`](https://www.npmjs.com/package/@firetell/firetell-client-sdk) và bắt đầu cuộc gọi thoại 2 chiều.

## Kiến trúc dự án

```text
firetell-voice-ai-demo/
├── apps/
│   ├── frontend/          # Vite + React + TypeScript + Tailwind CSS + @firetell/firetell-client-sdk
│   │   ├── .npmrc         # Trỏ @firetell scope về https://registry.npmjs.org
│   │   └── README.md
│   └── server-api/        # Node.js + Express + TypeScript cấp phát Client JWT (HS256)
│       ├── .env.example
│       └── README.md
├── package.json           # Script chạy chung cả backend & frontend
└── README.md
```

Chi tiết từng phần:
- [Frontend README](./apps/frontend/README.md)
- [Backend README](./apps/server-api/README.md)

## Luồng hoạt động

```text
[Trình duyệt] ──(1. Bấm "Gọi thử" & nhập SĐT VN)──▶ [Modal <dialog>]
      │
      ├──(2. POST /api/client-token { phoneNumber })──▶ [Express Server] (ký HS256 JWT bằng sk-...)
      │
      ◀──(3. Trả về { token, domain, callTarget })──────┘
      │
      └──(4. new FiretellClient(token, domain) + Call.start())──▶ [Firetell WebRTC & Voice AI Call Flow]
```

1. **Trang chủ lần đầu truy cập**: Giới thiệu trải nghiệm gọi Voice AI trên trình duyệt kèm visual mô phỏng softphone, luồng xử lý và hội thoại mẫu.
2. **Nút "Gọi thử"**: Mở modal `<dialog>` nhập số điện thoại Việt Nam (`09x...`, `08x...`, `07x...`, `05x...`, `03x...`, `02x...` hoặc `+84...`).
3. **Lấy Client JWT**: Gọi `POST /api/client-token` tới backend Node.js Express (tham chiếu [Firetell Authentication Docs](https://firetell.com/docs/developers/getting-started/authentication.md)).
4. **Kết nối Voice AI**: Khởi tạo `FiretellClient`, chờ `client.ready`, tạo `Call` và gọi `call.start()`. Người dùng có thể **Tắt/Bật mic**, **Giữ máy**, **Gửi phím DTMF**, xem **sóng âm** và **phụ đề hội thoại trực tiếp**.

## Yêu cầu chuẩn bị

- **Node.js** >= 18 (khuyến nghị Node 20+)
- Tài khoản **Firetell Console** (`https://console.firetell.com`) đã cấu hình:
  1. **API Key** (`sid-...` và `sk-...`) trong **Workspace Settings → API Keys**.
  2. **Outbound Call Flow** (`cf_...`) có `trigger_type = "outbound"` điều hướng tới **Voice AI Agent**.

## Hướng dẫn cài đặt & chạy local

### 1. Cài đặt dependencies

Tại thư mục gốc `firetell-voice-ai-demo`:

```bash
npm install
npm run install:all
```

### 2. Cấu hình biến môi trường Backend

```bash
cp apps/server-api/.env.example apps/server-api/.env
```

Mở `apps/server-api/.env` và điền các giá trị thật từ Firetell Console:

```env
PORT=4000
FRONTEND_ORIGIN=http://localhost:5173

FIRETELL_API_KEY_SID=sid-your_api_key_sid
FIRETELL_API_KEY_SECRET=sk-your_api_key_secret
FIRETELL_WORKSPACE_DOMAIN=yourcompany.firetell.app
FIRETELL_CALL_FLOW_ID=cf_your_call_flow_id
FIRETELL_DEMO_CALL_TO=voice-ai
FIRETELL_JWT_EXPIRES_IN=1h
```

### 3. Khởi chạy

```bash
npm run dev
```

- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:4000` (Vite tự động proxy `/api/*` sang backend)

> Khi dùng WebRTC trên trình duyệt, hãy truy cập qua `http://localhost:5173` hoặc **HTTPS** để trình duyệt cho phép quyền truy cập Microphone.

## Kiểm tra test & build

```bash
npm test
npm run build
```

## Xử lý sự cố thường gặp

- **Lỗi `MISSING_CONFIG`**: Chưa tạo `apps/server-api/.env` hoặc vẫn còn giữ giá trị mẫu (`sid-your_api_key_sid`, `cf_your_call_flow_id`, ...).
- **Lỗi `NotAllowedError` / Microphone**: Trình duyệt chưa được cấp quyền Microphone hoặc đang mở qua IP HTTP không phải `localhost`/`https`.
- **Lỗi cài `@firetell/firetell-client-sdk` (404 trên GitHub Packages)**: Kiểm tra lại file `apps/frontend/.npmrc` có dòng `@firetell:registry=https://registry.npmjs.org` để ghi đè cấu hình global `~/.npmrc` nếu có.
