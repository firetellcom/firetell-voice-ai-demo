# Firetell Voice AI Browser Demo — Frontend

Browser WebRTC client for the **Firetell Voice AI Demo**, built with **Vite**, **React**, **TypeScript**, **Tailwind CSS**, and [`@firetell/firetell-client-sdk`](https://www.npmjs.com/package/@firetell/firetell-client-sdk).

## Features

- **Landing & Product Visual**: Introduces browser-based Voice AI calling with an interactive softphone preview, call-flow diagram, and live dialogue mockup.
- **Vietnamese Phone Input Modal**: Native `<dialog>` modal supporting `09x...`, `02x...`, `84...`, and `+84...` formats with client-side E.164 normalization and quick sample presets.
- **`@firetell/firetell-client-sdk` Integration**:
  - Initializes `FiretellClient(token, domain)` using the Client JWT returned by the Express backend.
  - Starts an outbound WebRTC call via `new Call(client, { to, from, isVideo: false })` and `call.start()`.
  - Supports **Mute/Unmute**, **Hold/Unhold**, **DTMF Keypad**, and **Hang Up**.
  - Renders live dual-channel Web Audio API metering, real-time transcription (`TRANSCRIPTION_DIALOGUE`), and post-call AI summary (`TRANSCRIPTION_COMPLETED`).
- **Developer Inspector**: Collapsible drawer showing decoded Client JWT claims, `call_id`, `ICE`/`SSE` states, and live SDK event logs.

## Setup & Local Development

> [`.npmrc`](./.npmrc) sets `@firetell:registry=https://registry.npmjs.org` so `@firetell/firetell-client-sdk` installs cleanly from npmjs.

```bash
npm install
npm run dev
```

Vite serves the app on `http://localhost:5273` and proxies `/api/*` requests to `http://localhost:4000` (configured in [vite.config.ts](./vite.config.ts)).

## Environment Variables

No `.env` file is required for local development with Vite's proxy. If deploying frontend and backend on separate origins, create `.env` from `.env.example`:

```env
VITE_API_BASE_URL=https://api.yourdomain.com
```

## Scripts

- `npm run dev`: Start Vite dev server (`http://localhost:5273`)
- `npm run build`: Type-check (`tsc -b`) and build for production (`vite build`)
- `npm run preview`: Preview the production build locally

## Directory Structure

```text
src/
├── components/
│   ├── ActiveCallConsole.tsx   # Live call controls, audio meter, DTMF, transcript & AI summary
│   ├── HowItWorksSection.tsx   # 3-step architecture breakdown & Developer Inspector
│   ├── Navbar.tsx              # Top navigation, backend status pill & GitHub link
│   ├── PhoneCallModal.tsx      # Native <dialog> modal for Vietnamese phone input
│   └── VoiceHeroVisual.tsx     # First-visit browser Voice AI product preview
├── hooks/
│   └── useFiretellVoiceCall.ts # FiretellClient, Call lifecycle & Web Audio API metering
├── services/
│   └── voiceDemoApi.ts         # Express API client (/api/health, /api/client-token)
├── types/
│   └── call.ts                 # TypeScript interfaces for call state & JWT claims
├── utils/
│   └── vnPhone.ts              # Vietnamese phone number validation & formatting
├── App.tsx
├── index.css
└── main.tsx
```
