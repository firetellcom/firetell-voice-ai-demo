# Firetell Voice AI Browser Demo — Backend (`server-api`)

Backend **Node.js + Express + TypeScript** chịu trách nhiệm xác thực số điện thoại đầu vào và ký **Client JWT** (`HS256`) cho frontend sử dụng `@firetell/firetell-client-sdk`, tuân theo tài liệu [Firetell Authentication](https://firetell.com/docs/developers/getting-started/authentication.md).

> **Bảo mật**: `FIRETELL_API_KEY_SECRET` (`sk-...`) chỉ nằm ở phía server và không bao giờ được gửi xuống trình duyệt.

## Cài đặt & Cấu hình

```bash
npm install
cp .env.example .env
```

Cập nhật các biến trong `.env`:

| Biến | Bắt buộc | Mô tả |
| :--- | :--- | :--- |
| `PORT` | Không | Cổng Express server (mặc định `4000`) |
| `FRONTEND_ORIGIN` | Không | Origin được phép CORS, phân tách bằng dấu phẩy (mặc định `http://localhost:5173`) |
| `FIRETELL_API_KEY_SID` | Có | API Key SID (`sid-...`) lấy từ Firetell Console |
| `FIRETELL_API_KEY_SECRET` | Có | API Key Secret (`sk-...`) dùng để ký JWT HS256 |
| `FIRETELL_WORKSPACE_DOMAIN` | Có | Domain workspace (ví dụ `yourcompany.firetell.app`) |
| `FIRETELL_CALL_FLOW_ID` | Có | Outbound Call Flow ID (`cf_...`) đã nối với Voice AI Agent |
| `FIRETELL_DEMO_CALL_TO` | Không | Giá trị `to` mặc định truyền vào `new Call(client, { to })` (mặc định `voice-ai`) |
| `FIRETELL_JWT_EXPIRES_IN` | Không | Thời hạn Client JWT (mặc định `1h`) |

## API Endpoints

### `GET /api/health`
Kiểm tra trạng thái server và danh sách biến môi trường còn thiếu (nếu chưa cấu hình `.env`).

### `POST /api/client-token`
Nhận số điện thoại Việt Nam, chuẩn hóa E.164 và phát hành Client JWT.

**Request body:**
```json
{
  "phoneNumber": "0901 234 567"
}
```

**Response `200 OK`:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "domain": "yourcompany.firetell.app",
  "callFlowId": "cf_your_call_flow_id",
  "callTarget": "voice-ai",
  "callerNumber": "+84901234567",
  "callerDisplay": "0901 234 567",
  "subject": "web_84901234567_a1b2c3",
  "expiresIn": "1h"
}
```

**Claims trong Client JWT (`HS256`):**
- `iss`: `FIRETELL_API_KEY_SID`
- `aud`: `"client-api"`
- `sub`: `web_<digits>_<random_hex>` (tuân thủ quy tắc chỉ chứa `[a-zA-Z0-9_.-]`, 1–64 ký tự)
- `domain`: `FIRETELL_WORKSPACE_DOMAIN`
- `call_flow_id`: `FIRETELL_CALL_FLOW_ID`
- `exp`: thời điểm hết hạn theo `FIRETELL_JWT_EXPIRES_IN`

## Scripts

- `npm run dev`: Chạy Express dev server với `tsx watch` (`http://localhost:4000`)
- `npm test`: Chạy unit tests kiểm tra chuẩn hóa số điện thoại VN và ký Client JWT
- `npm run build`: Biên dịch TypeScript ra `dist/`
- `npm start`: Chạy bản build `node dist/index.js`
