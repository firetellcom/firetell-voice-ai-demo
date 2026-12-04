# Firetell Voice AI Browser Demo

An open-source reference demo for calling a **Firetell Voice AI Agent** directly from the browser over WebRTC — using **Vite + TypeScript + Tailwind CSS** with [`@firetell/firetell-client-sdk`](https://www.npmjs.com/package/@firetell/firetell-client-sdk) on the frontend and **Node.js + Express** on the backend to issue short-lived **Client JWT** tokens.

- **Repository**: [github.com/firetellcom/firetell-voice-ai-demo](https://github.com/firetellcom/firetell-voice-ai-demo)
- **Authentication Docs**: [firetell.com/docs/developers/getting-started/authentication](https://firetell.com/docs/developers/getting-started/authentication)

## Architecture

```text
firetell-voice-ai-demo/
├── apps/
│   ├── frontend/          # Vite + React + TypeScript + Tailwind CSS + @firetell/firetell-client-sdk
│   │   ├── .npmrc         # Points @firetell scope to https://registry.npmjs.org
│   │   └── README.md
│   └── server-api/        # Node.js + Express + TypeScript issuing HS256 Client JWTs
│       ├── .env.example
│       └── README.md
├── package.json           # Root scripts to install, test, build, and run both apps
└── README.md
```

Detailed guides for each app:
- [Frontend README](./apps/frontend/README.md)
- [Backend README](./apps/server-api/README.md)

## Call Flow

```text
[Browser] ──(1. Click "Gọi thử" & enter VN phone)──▶ [Modal <dialog>]
    │
    ├──(2. POST /api/client-token { phoneNumber })──▶ [Express Server] (signs HS256 JWT with sk-...)
    │
    ◀──(3. Return { token, domain, callTarget })─────┘
    │
    └──(4. new FiretellClient(token, domain) + Call.start())──▶ [Firetell WebRTC & Voice AI Call Flow]
```

1. **Landing view**: Introduces the browser-based Voice AI experience alongside an interactive softphone preview and call-flow visual.
2. **Phone number modal**: Clicking **"Gọi thử"** opens a native `<dialog>` modal that validates and normalizes Vietnamese phone numbers (`09x...`, `08x...`, `07x...`, `05x...`, `03x...`, `02x...`, or `+84...`) to E.164.
3. **Client JWT issuance**: The frontend calls `POST /api/client-token` on the Express backend, which signs an `HS256` JWT (`aud: "client-api"`, `call_flow_id`, `domain`, `iss`, `sub`) without ever exposing the API Key Secret (`sk-...`) to the browser.
4. **WebRTC Voice AI call**: The frontend initializes `FiretellClient`, awaits `client.ready`, creates a `Call` instance, and invokes `call.start()`. During the call, users get live dual-channel audio metering, Mute/Unmute, Hold/Unhold, a DTMF keypad, real-time transcription subtitles, and post-call AI summary.

## Prerequisites

- **Node.js** >= 18 (Node 20+ recommended)
- A **Firetell** workspace ([console.firetell.com](https://console.firetell.com)) with:
  1. An **API Key** (`sid-...` and `sk-...`) under **Workspace Settings → API Keys**.
  2. An **Outbound Call Flow** (`cf_...`) with `trigger_type = "outbound"` connected to your **Voice AI Agent**.

## Quick Start

### 1. Clone and install dependencies

```bash
git clone https://github.com/firetellcom/firetell-voice-ai-demo.git
cd firetell-voice-ai-demo
npm install
npm run install:all
```

### 2. Configure backend environment variables

```bash
cp apps/server-api/.env.example apps/server-api/.env
```

Edit `apps/server-api/.env` with your Firetell credentials:

```env
PORT=4601
FRONTEND_ORIGIN=http://localhost:5273

FIRETELL_API_KEY_SID=sid-your_api_key_sid
FIRETELL_API_KEY_SECRET=sk-your_api_key_secret
FIRETELL_WORKSPACE_DOMAIN=yourcompany.firetell.app
FIRETELL_CALL_FLOW_ID=cf_your_call_flow_id
FIRETELL_DEMO_CALL_TO=voice-ai
FIRETELL_JWT_EXPIRES_IN=1h
```

### 3. Run locally

```bash
npm run dev
```

- **Frontend (Vite)**: `http://localhost:5273`
- **Backend (Express)**: `http://localhost:4601` (Vite proxies `/api/*` to port `4601` in development)

> WebRTC microphone access requires `localhost` or `HTTPS`.

## Testing & Building

```bash
npm test
npm run build
```

## Troubleshooting

- **`MISSING_CONFIG` error**: Ensure `apps/server-api/.env` exists and placeholder values (`sid-your_api_key_sid`, `cf_your_call_flow_id`, etc.) have been replaced with real credentials.
- **`NotAllowedError` / Microphone access denied**: Grant microphone permission in the browser and make sure you are accessing the app via `http://localhost:5273` or `HTTPS`.
- **`404` when installing `@firetell/firetell-client-sdk`**: Make sure `apps/frontend/.npmrc` is present (`@firetell:registry=https://registry.npmjs.org`) so npm resolves `@firetell/*` from the public npm registry instead of any custom global registry override.

## Contributing

Contributions are welcome! Bug reports, documentation fixes, and pull requests all help. See [CONTRIBUTING.md](CONTRIBUTING.md) to get started.

## License

[MIT](LICENSE) © Firetell LLC
