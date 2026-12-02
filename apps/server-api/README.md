# Firetell Voice AI Browser Demo — Backend (`server-api`)

**Node.js + Express + TypeScript** server responsible for validating Vietnamese phone numbers and signing short-lived **Client JWT** tokens (`HS256`) for [`@firetell/firetell-client-sdk`](https://www.npmjs.com/package/@firetell/firetell-client-sdk), following the [Firetell Authentication Guide](https://firetell.com/docs/developers/getting-started/authentication.md).

> **Security**: Your `FIRETELL_API_KEY_SECRET` (`sk-...`) stays strictly on the backend and is never exposed to client-side code.

## Setup & Configuration

```bash
npm install
cp .env.example .env
```

Configure the environment variables in `.env`:

| Variable | Required | Description |
| :--- | :--- | :--- |
| `PORT` | No | Express server port (default: `4000`) |
| `FRONTEND_ORIGIN` | No | Comma-separated allowed CORS origins (default: `http://localhost:5273`) |
| `FIRETELL_API_KEY_SID` | Yes | API Key SID (`sid-...`) from Firetell Console |
| `FIRETELL_API_KEY_SECRET` | Yes | API Key Secret (`sk-...`) used to sign HS256 JWTs |
| `FIRETELL_WORKSPACE_DOMAIN` | Yes | Full workspace domain (e.g. `yourcompany.firetell.app`) |
| `FIRETELL_CALL_FLOW_ID` | Yes | Outbound Call Flow ID (`cf_...`) routed to your Voice AI Agent |
| `FIRETELL_DEMO_CALL_TO` | No | Default `to` target passed to `new Call(client, { to })` (default: `voice-ai`) |
| `FIRETELL_JWT_EXPIRES_IN` | No | Client JWT lifetime (default: `1h`) |

## API Endpoints

### `GET /api/health`
Returns server health status and any missing required Firetell environment variables.

### `POST /api/client-token`
Validates a Vietnamese phone number, normalizes it to E.164, and returns a signed Client JWT.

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

**Client JWT Claims (`HS256`):**
- `iss`: `FIRETELL_API_KEY_SID`
- `aud`: `"client-api"`
- `sub`: `web_<digits>_<random_hex>` (1–64 chars matching `[a-zA-Z0-9_.-]`)
- `domain`: `FIRETELL_WORKSPACE_DOMAIN`
- `call_flow_id`: `FIRETELL_CALL_FLOW_ID`
- `exp`: Expiration timestamp derived from `FIRETELL_JWT_EXPIRES_IN`

## Scripts

- `npm run dev`: Start Express dev server with `tsx watch` (`http://localhost:4000`)
- `npm test`: Run unit tests for Vietnamese phone normalization and Client JWT signing
- `npm run build`: Compile TypeScript to `dist/`
- `npm start`: Run production build (`node dist/index.js`)
