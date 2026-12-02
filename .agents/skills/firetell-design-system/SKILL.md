---
version: 2.0.0
name: firetell-design-system
description: Official Firetell Multi-Platform Design System (built on the Cal.com architectural language) for Marketing & Docs Web, Agent Call Center Portal (Web App), Chrome Extension (Softphone/Side Panel), and Mobile Apps (iOS/Android). Anchored on a crisp white canvas (#ffffff), near-black primary CTAs (#111111), Cal Sans + Inter + JetBrains Mono typography, soft-rounded cards (12px), sparse warm brand accents (<= 5%), and strict telecom status semantics.

colors:
  # Core Monochrome & Surfaces (--firetell-*)
  primary: '#111111'
  primary-active: '#242424'
  primary-disabled: '#e5e7eb'
  ink: '#111111'
  body: '#374151'
  muted: '#6b7280'
  muted-soft: '#898989'
  hairline: '#e5e7eb'
  hairline-soft: '#f3f4f6'
  canvas: '#ffffff'
  surface-soft: '#f8f9fa'
  surface-card: '#f5f5f5'
  surface-strong: '#e5e7eb'
  surface-dark: '#101010'
  surface-dark-elevated: '#1a1a1a'
  on-primary: '#ffffff'
  on-dark: '#ffffff'
  on-dark-soft: '#a1a1aa'

  # Firetell Brand Warmth (Use sparingly <= 5% of viewport; NEVER on primary CTAs or H1 text)
  warm: '#ea580c'
  warm-accent: '#fb923c'
  warm-soft: '#fff7ed'
  warm-border: '#fed7aa'
  warm-ink: '#9a3412'

  # Pastel Avatar & Tag Fills (Always paired with #111111 ink text)
  avatar-apricot: '#fed7aa'
  avatar-amber: '#fde68a'
  avatar-mint: '#bbf7d0'
  avatar-pink: '#fbcfe8'
  brand-accent: '#3b82f6'
  badge-orange: '#fb923c'
  badge-pink: '#ec4899'
  badge-violet: '#8b5cf6'
  badge-emerald: '#34d399'

  # Strict Telecom & Operational Status Semantics
  success: '#10b981'
  success-soft: '#ecfdf5'
  success-border: '#a7f3d0'
  success-ink: '#065f46'
  warning: '#f59e0b'
  warning-soft: '#fffbeb'
  warning-border: '#fde68a'
  warning-ink: '#92400e'
  error: '#ef4444'
  error-soft: '#fef2f2'
  error-border: '#fecaca'
  error-ink: '#991b1b'

typography:
  display-xl:
    fontFamily: 'Cal Sans, Inter, sans-serif'
    fontSize: 'clamp(2.25rem, 1.5rem + 3vw, 4rem)' # Max 64px
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -0.032em
  display-lg:
    fontFamily: 'Cal Sans, Inter, sans-serif'
    fontSize: 'clamp(1.875rem, 1.3rem + 2vw, 3rem)' # Max 48px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.03em
  display-md:
    fontFamily: 'Cal Sans, Inter, sans-serif'
    fontSize: 'clamp(1.5rem, 1.15rem + 1.2vw, 2.25rem)' # Max 36px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.028em
  display-sm:
    fontFamily: 'Cal Sans, Inter, sans-serif'
    fontSize: 'clamp(1.375rem, 1.15rem + 0.8vw, 1.75rem)' # Max 28px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.018em
  title-lg:
    fontFamily: 'Inter, sans-serif'
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.014em
  title-md:
    fontFamily: 'Inter, sans-serif'
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  title-sm:
    fontFamily: 'Inter, sans-serif'
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  body-lg:
    fontFamily: 'Inter, sans-serif'
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  body-md:
    fontFamily: 'Inter, sans-serif'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  body-sm:
    fontFamily: 'Inter, sans-serif'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  caption:
    fontFamily: 'Inter, sans-serif'
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0
  tabular-timer:
    fontFamily: 'Inter, sans-serif'
    fontSize: 14px
    fontWeight: 600
    fontVariantNumeric: 'tabular-nums'
    lineHeight: 1.2
  code:
    fontFamily: 'JetBrains Mono, ui-monospace, monospace'
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  button:
    fontFamily: 'Inter, sans-serif'
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0
  nav-link:
    fontFamily: 'Inter, sans-serif'
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  pill: 9999px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 96px

components:
  button-primary:
    className: '.firetell-btn-primary'
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-primary}'
    typography: '{typography.button}'
    rounded: '{rounded.md}'
    padding: 12px 20px
    height: 40px
  button-primary-active:
    backgroundColor: '{colors.primary-active}'
    textColor: '{colors.on-primary}'
    rounded: '{rounded.md}'
  button-primary-disabled:
    backgroundColor: '{colors.primary-disabled}'
    textColor: '{colors.muted}'
    rounded: '{rounded.md}'
  button-secondary:
    className: '.firetell-btn-secondary'
    backgroundColor: '{colors.canvas}'
    textColor: '{colors.ink}'
    borderColor: '{colors.hairline}'
    typography: '{typography.button}'
    rounded: '{rounded.md}'
    padding: 12px 20px
    height: 40px
  button-hangup:
    backgroundColor: '{colors.error}'
    textColor: '{colors.on-primary}'
    typography: '{typography.button}'
    rounded: '{rounded.md}'
    height: 40px
  button-answer:
    backgroundColor: '{colors.success}'
    textColor: '{colors.on-primary}'
    typography: '{typography.button}'
    rounded: '{rounded.md}'
    height: 40px
  top-nav:
    backgroundColor: '{colors.canvas}'
    textColor: '{colors.ink}'
    borderColor: '{colors.hairline}'
    typography: '{typography.nav-link}'
    height: 64px
  nav-pill-group:
    className: '.firetell-nav-pill-group'
    backgroundColor: '{colors.surface-soft}'
    borderColor: '{colors.hairline}'
    textColor: '{colors.ink}'
    typography: '{typography.nav-link}'
    rounded: '{rounded.pill}'
    padding: 6px
  category-tab:
    className: '.firetell-category-tab'
    backgroundColor: transparent
    textColor: '{colors.muted}'
    typography: '{typography.nav-link}'
    padding: 8px 14px
    rounded: '{rounded.pill}'
  category-tab-active:
    className: '.firetell-category-tab-active'
    backgroundColor: '{colors.canvas}'
    textColor: '{colors.ink}'
    rounded: '{rounded.pill}'
  hero-app-mockup-card:
    className: '.firetell-hero-mockup-card'
    backgroundColor: '{colors.canvas}'
    borderColor: '{colors.hairline}'
    textColor: '{colors.ink}'
    rounded: '{rounded.xl}'
  feature-card:
    className: '.firetell-feature-card'
    backgroundColor: '{colors.surface-card}'
    textColor: '{colors.ink}'
    typography: '{typography.title-md}'
    rounded: '{rounded.lg}'
    padding: 32px
  feature-icon-card:
    className: '.firetell-feature-icon-card'
    backgroundColor: '{colors.canvas}'
    borderColor: '{colors.hairline}'
    textColor: '{colors.ink}'
    typography: '{typography.title-sm}'
    rounded: '{rounded.lg}'
    padding: 24px
  product-mockup-card:
    className: '.firetell-product-mockup-card'
    backgroundColor: '{colors.canvas}'
    borderColor: '{colors.hairline}'
    textColor: '{colors.ink}'
    rounded: '{rounded.lg}'
    padding: 24px
  pricing-tier-card:
    className: '.firetell-pricing-card'
    backgroundColor: '{colors.canvas}'
    borderColor: '{colors.hairline}'
    textColor: '{colors.ink}'
    typography: '{typography.title-lg}'
    rounded: '{rounded.lg}'
    padding: 32px
  pricing-tier-card-featured:
    className: '.firetell-pricing-card-featured'
    backgroundColor: '{colors.surface-dark}'
    textColor: '{colors.on-dark}'
    typography: '{typography.title-lg}'
    rounded: '{rounded.lg}'
    padding: 32px
  badge-pill:
    className: '.firetell-badge-pill'
    backgroundColor: '{colors.surface-card}'
    textColor: '{colors.ink}'
    typography: '{typography.caption}'
    rounded: '{rounded.pill}'
    padding: 4px 12px
  warm-pill:
    className: '.firetell-warm-pill'
    backgroundColor: '{colors.warm-soft}'
    borderColor: '{colors.warm-border}'
    textColor: '{colors.warm-ink}'
    rounded: '{rounded.pill}'
    padding: 3px 10px
  cta-band-light:
    className: '.firetell-cta-band-light'
    backgroundColor: '{colors.surface-card}'
    borderColor: '{colors.hairline}'
    textColor: '{colors.ink}'
    typography: '{typography.display-sm}'
    rounded: '{rounded.lg}'
    padding: 48px
  footer:
    backgroundColor: '{colors.surface-dark}'
    textColor: '{colors.on-dark-soft}'
    typography: '{typography.body-sm}'
    padding: 64px
  softphone-dialer-bar:
    backgroundColor: '{colors.canvas}'
    borderColor: '{colors.hairline}'
    textColor: '{colors.ink}'
    rounded: '{rounded.lg}'
    padding: 12px 16px
  ai-copilot-summary-card:
    backgroundColor: '{colors.surface-soft}'
    borderColor: '{colors.hairline}'
    textColor: '{colors.ink}'
    rounded: '{rounded.md}'
    padding: 12px
  data-table-clean:
    backgroundColor: '{colors.canvas}'
    borderColor: '{colors.hairline}'
    rowBorderColor: '{colors.hairline-soft}'
    rowHeight: 40px
---

## 1. Overview & Brand Philosophy

Firetell's design system adapts **Cal.com's architectural minimalism** for a B2B CPaaS, Cloud Contact Center, and Voice AI ecosystem across four surfaces:
1. **Marketing & Developer Docs Web**
2. **Agent Call Center Portal & Admin Console (Web App)**
3. **Chrome Extension (Popup Softphone & Side Panel)**
4. **Mobile Apps (iOS & Android Softphone / Agent Workspace)**

The interface is anchored on a crisp white canvas (`--firetell-canvas: #ffffff`), near-black primary actions (`--firetell-primary: #111111`), light-gray structural cards (`--firetell-surface-card: #f5f5f5`), and `1px solid #e5e7eb` hairline borders.

**Key Characteristics:**
- **Monochrome Action Layer**: Primary CTAs are always `#111111` with white text and `8px` radius (`.firetell-btn-primary`). Secondary actions use a white background with a `1px solid #e5e7eb` border (`.firetell-btn-secondary`).
- **Real Product UI Over Abstract Illustrations**: Instead of decorative marketing vectors or glowing abstract art, cards embed real, legible product UI fragments (live call cards, AI summaries, visual call flows, clean SDK snippets).
- **The 5% Warmth Rule**: Firetell's flame logo is already strong. In UI, brand warmth (`--firetell-warm-accent: #fb923c`, `--firetell-warm-soft: #fff7ed`, `--firetell-warm-border: #fed7aa`) is restricted to **at most 5% of the viewport** (small status dots, `VIP` / `24/7 AI` tags, AI sparkle icons).
- **Scarcity of Dark Surfaces**: `#101010` (`--firetell-surface-dark`) is used **only** for the featured Pricing Tier card (`.firetell-pricing-card-featured`), the global Footer, or an optional docked floating call bar.

---

## 2. Colors & Telecom Status Semantics

### Why Red Must Never Be Used as a Decorative Accent
In call center, softphone, and enterprise SaaS interfaces, saturated red (`#dc2626` / `#ef4444`) is universally wired to **Hang Up / Call Failed / System Outage / Destructive Purge**. Applying red to headlines, checklists, or card borders creates visual anxiety and makes a healthy dashboard look like an incident alert.

### Strict Semantic Color Mapping for Telecom & Agent States

| Semantic State | Token / Hex | Allowed Usage Across Portal, Extension & Mobile |
| :--- | :--- | :--- |
| **Primary Action / Default UI** | `--firetell-primary` (`#111111`) | Primary CTA buttons, active tab text, headings (`H1`–`H3`), primary icons. |
| **Brand Warmth (<= 5% area)** | `--firetell-warm-accent` (`#fb923c`)<br>`--firetell-warm-soft` (`#fff7ed`)<br>`--firetell-warm-border` (`#fed7aa`)<br>`--firetell-warm-ink` (`#9a3412`) | Small announcement dots (`.firetell-warm-dot`), `VIP Customer` / `24/7 AI` pills (`.firetell-warm-pill`), AI Copilot sparkle icon. **Never** on H1 text or full card borders. |
| **Live / Connected / Available** | `--firetell-success` (`#10b981`)<br>Bg: `#ecfdf5`, Border: `#a7f3d0`, Text: `#065f46` | Agent status `Available`, `Answer Call` button, `Live • 01:14` badge, `AI Summary Attached` pill, `Positive Sentiment`, SIP Trunk `Registered`. |
| **Ringing / On Hold / Wrap-up** | `--firetell-warning` (`#f59e0b`)<br>Bg: `#fffbeb`, Border: `#fde68a`, Text: `#92400e` | Incoming call ringing indicator, `On Hold` state, Agent `Away` / `After-Call Wrap-up`, queue wait-time warning. |
| **Hang Up / Error / Offline** | `--firetell-error` (`#ef4444`)<br>Bg: `#fef2f2`, Border: `#fecaca`, Text: `#991b1b` | **Strictly reserved for**: `End Call / Hang Up` button, `Decline Call`, `Muted Mic` indicator, `SIP Disconnected`, or form validation errors. |
| **Pastel Avatars** | `#fed7aa` (Apricot) · `#fde68a` (Amber) · `#bbf7d0` (Mint) · `#fbcfe8` (Pink) | 36px circular caller/agent avatars (`.firetell-avatar-circle`) with `#111111` dark initials. Never use dark/saturated red gradients on avatars. |

---

## 3. Typography & Tabular Numerals

### Font Stack
1. **Cal Sans** (`weight: 600`, letter-spacing `-0.032em` to `-0.018em`, `text-wrap: balance`): Used exclusively for Marketing & Section Display Headlines (`H1`, `H2`, `H3` via `.firetell-display-xl` to `.firetell-display-sm`). Never use weight `700` on Cal Sans.
2. **Inter** (`weight: 400, 500, 600`): Used for all body copy, buttons, navigation, data tables, form inputs, and the entire **Agent Call Center Portal**, **Chrome Extension**, and **Mobile App** UI.
3. **JetBrains Mono** (`weight: 400, 500`): Used for API snippets, webhook JSON payloads, SIP URIs, and Call-IDs (`.firetell-code`).

### Mandatory `tabular-nums` for Telecom UI
In the **Agent Call Center Portal**, **Chrome Extension**, and **Mobile Softphone**, any live-updating number MUST apply `font-variant-numeric: tabular-nums` so digits do not jitter horizontally every second:
- Live call duration timers (`00:42`, `01:14`)
- Queue SLA countdowns & hold timers
- Phone numbers (`+1 (888) 555-0199`, `+84 28 7300 8888`)
- Keypad digits & billing balances

---

## 4. Multi-Platform Density & Layout Matrix

The original Cal.com marketing spec uses generous `96px` section padding and `32px` card padding. Product teams MUST adapt spacing density to their target viewport using the matrix below:

| Platform Surface | Viewport & Container | Spacing & Density | Platform-Specific Layout Rules |
| :--- | :--- | :--- | :--- |
| **1. Marketing & Docs Web** | `.firetell-container` (`max-width: 1360px`, centered, `16px–32px` horizontal padding) | Section: `96px` desktop (`64px` mobile)<br>Card padding: `24px–32px`<br>Grid gap: `24px` | Alternate bands between `#ffffff` and `#f8f9fa`. Use 12-col grid (6/6 or 7/5 hero split). Max 4 cards per row on desktop. |
| **2. Agent Call Center Portal (Web App)** | Full-viewport App Shell (`100vw × 100vh`)<br>Left Sidebar: `240px` (`64px` collapsed)<br>Top Header: `56px` | Panel padding: `16px–20px`<br>Card radius: `8px–12px`<br>Table row height: `40px`<br>Grid gap: `12px–16px` | Use `Inter` for all headings (`16px–20px`, weight `600`). Keep active call controls & AI Copilot pinned in a `320px–360px` right inspector rail so agents never lose call context while browsing CRM records. |
| **3. Chrome Extension (Popup & Side Panel)** | Popup: `360px × 540px`<br>Side Panel: `360px–400px × 100vh` | Compact padding: `12px–16px`<br>Control height: `36px`<br>Card radius: `8px–10px`<br>Gap: `8px–12px` | Single-column layout; **zero horizontal scroll**. Top bar (`48px`) holds Agent Status Pill + Dialer/History switcher (`.firetell-nav-pill-group`). Bottom bar (`sticky bottom-0`) holds Call / Hangup action. |
| **4. Mobile App (iOS & Android)** | Portrait viewport + Safe Area Insets (`env(safe-area-inset-*)`) | Screen padding: `16px`<br>Card padding: `16px`<br>Bottom Tab Bar: `56px` | **Touch Targets**: All interactive buttons, keypad keys, and call controls MUST be at least **`44×44pt` (iOS) / `48×48dp` (Android)**. Incoming calls and active keypad use a bottom sheet (`rounded-t-[16px]`). |

---

## 5. Cross-Platform Component Specifications

### A. Shared Core Components (All Platforms)
- **Primary Button (`.firetell-btn-primary`)**: `#111111` background, `#ffffff` text, `8px` radius, `14px` Inter `600`, `40px` height (`36px` in Chrome Extension, `48px` on Mobile). Hover/active shifts to `#242424`.
- **Secondary Button (`.firetell-btn-secondary`)**: `#ffffff` background, `#111111` text, `1px solid #e5e7eb` border, `8px` radius. Hover shifts background to `#f8f9fa` and border to `#d1d5db`.
- **Segmented Pill Switcher (`.firetell-nav-pill-group` + `.firetell-category-tab`)**: Pill container (`border-radius: 9999px`, `background: #f8f9fa`, `border: 1px solid #e5e7eb`, `padding: 4px–6px`). Active tab has `#ffffff` background, `#111111` text (`weight: 600`), and subtle shadow `0 1px 2px rgba(0,0,0,0.05)`.
- **Form Controls (`.firetell-input`, `.firetell-select`, `.firetell-textarea`)**: `#ffffff` fill, `1px solid #e5e7eb` border, `8px` radius, `#111111` text, `#898989` placeholder. Focus state: `border-color: #111111` with `0 0 0 2px rgba(17, 17, 17, 0.08)` ring.

### B. Agent Portal, Chrome Extension & Mobile Softphone Components
- **`agent-status-pill`**:
  - Compact pill in top header (`height: 32px`, `rounded-full`, `bg-[#f8f9fa]`, `border: 1px solid #e5e7eb`, `px-3`).
  - Displays an `8px` semantic status dot (`#10b981` Available · `#f59e0b` Busy/Wrap-up · `#6b7280` Offline) + status label in `13px` Inter `600` `#111111`.
- **`softphone-dialer-bar` & `active-call-card`**:
  - Container: White surface (`#ffffff`) or elevated soft surface (`#f8f9fa`), `1px solid #e5e7eb`, `12px` radius.
  - Caller Header: `36px` pastel `.firetell-avatar-circle` (`#fed7aa` with `#111111` initials) + Caller Name (`14px` weight `600` `#111111`) + `.firetell-warm-pill` (`VIP`) + Phone number (`12px` `#6b7280` `tabular-nums`) + Live timer pill (`bg-[#ecfdf5] text-[#065f46] tabular-nums`).
  - Call Controls Row: Secondary call actions (`Mute`, `Hold`, `Keypad`, `Transfer`, `Record`) use neutral `#f5f5f5` circular/rounded-md buttons (`border: 1px solid #e5e7eb`, `#111111` icon). When `Mute` or `Hold` is toggled active, use `#111111` fill with `#ffffff` icon (or `#fffbeb`/`#92400e` for Hold). The `End Call` button is the ONLY red button (`bg-[#ef4444] hover:bg-[#dc2626] text-white`).
- **`ai-copilot-summary-card`**:
  - Used during live call handoffs and post-call wrap-up.
  - Surface: `#f8f9fa` background, `1px solid #e5e7eb` border, `8px–12px` radius, `12px` internal padding.
  - Header: Sparkle icon (`text-[#ea580c]`) + `"AI Brief / Call Summary"` (`12px` weight `600` `#111111`) + Sentiment tag (`Positive` in `#ecfdf5`/`#065f46` or `Neutral` in `#f3f4f6`/`#374151`).
  - Body: 2–3 concise bullet points in `12px–13px` `#374151` highlighting customer intent, order/ticket ID, and next action item.
- **`data-table-clean` (Call Logs / CDR / Contacts)**:
  - White background (`#ffffff`), outer wrapper `1px solid #e5e7eb` with `12px` radius (`overflow-hidden`).
  - Table Header (`thead`): `bg-[#f8f9fa]`, `border-b border-[#e5e7eb]`, `12px` uppercase tracking-wider `font-semibold text-[#6b7280]`.
  - Table Rows (`tbody tr`): `height: 40px–44px`, `border-b border-[#f3f4f6]`, `hover:bg-[#f8f9fa]`. Never use heavy zebra striping.

---

## 6. Multi-Persona Progressive Disclosure Rule

Whether designing a **Marketing Page**, an **Agent Portal Screen**, or a **Chrome Extension View**, never dump raw engineering telemetry onto the primary canvas:
1. **Layer 1 — Human & Business Context (Default View)**: Show caller identity, conversation status, AI-generated summary, business outcome, and primary user actions.
2. **Layer 2 — Operational Flow (Manager / Ops View)**: Show visual routing steps, queue assignment, SLA timers, and team availability.
3. **Layer 3 — Technical Telemetry & API (Developer / Inspector View)**: Group SIP headers, Call-IDs, WebRTC MOS/jitter metrics, webhook payloads, and SDK code snippets inside a dedicated tab (`Developer` / `Inspector`) or collapsible drawer.

---

## 7. Anti-AI-Slop Guardrails (Strict Do's and Don'ts)

### DO:
- **DO** keep 95% of every screen in calm monochrome (`#ffffff`, `#f8f9fa`, `#f5f5f5`, `#e5e7eb`, `#374151`, `#111111`).
- **DO** use `--firetell-*` CSS custom properties and `.firetell-*` utility classes for consistent cross-team theming.
- **DO** use native HTML5 elements (`<dialog>`, `<nav>`, `<button>`, `<input>`) + Tailwind CSS instead of heavy widget libraries (like PrimeNG) that inject conflicting runtime styles.
- **DO** use `font-variant-numeric: tabular-nums` on every call timer, phone number, and live counter.
- **DO** pair dot-grid canvases (`.firetell-dot-canvas`) with crisp white node cards (`bg-white border border-[#e5e7eb]`) when visualizing call flows or routing diagrams.

### DON'T:
- **DON'T** use dark navy/slate/violet backgrounds (`#030712`, `bg-gray-950`, `bg-slate-900`) for pages, portals, or extensions.
- **DON'T** add glowing blurred background orbs (`blur-3xl`, radial neon gradients) or glassmorphic cards (`backdrop-blur-xl bg-white/5`).
- **DON'T** apply gradient text (`bg-gradient-to-r bg-clip-text text-transparent`) or red text (`#dc2626`) to headings.
- **DON'T** use red (`#dc2626` / `#ef4444`) on checklists, feature icons, or active call borders — reserve red strictly for `Hang Up` and destructive/error states.
- **DON'T** use border radii larger than `16px` (`--firetell-rounded-xl`) on rectangular cards.

---

## 8. Portable CSS Token Reference (`--firetell-*`)

Copy this `:root` block into any Web Portal, Chrome Extension, or WebView stylesheet to share the exact Firetell token foundation:

```css
:root {
  /* Core Monochrome & Surfaces */
  --firetell-primary: #111111;
  --firetell-primary-active: #242424;
  --firetell-primary-disabled: #e5e7eb;
  --firetell-ink: #111111;
  --firetell-body: #374151;
  --firetell-muted: #6b7280;
  --firetell-muted-soft: #898989;
  --firetell-hairline: #e5e7eb;
  --firetell-hairline-soft: #f3f4f6;
  --firetell-canvas: #ffffff;
  --firetell-surface-soft: #f8f9fa;
  --firetell-surface-card: #f5f5f5;
  --firetell-surface-strong: #e5e7eb;
  --firetell-surface-dark: #101010;
  --firetell-surface-dark-elevated: #1a1a1a;
  --firetell-on-primary: #ffffff;
  --firetell-on-dark: #ffffff;
  --firetell-on-dark-soft: #a1a1aa;

  /* Brand Warmth (Use sparingly <= 5% of viewport) */
  --firetell-warm: #ea580c;
  --firetell-warm-accent: #fb923c;
  --firetell-warm-soft: #fff7ed;
  --firetell-warm-border: #fed7aa;
  --firetell-warm-ink: #9a3412;

  /* Telecom & Operational Status Semantics */
  --firetell-success: #10b981;
  --firetell-warning: #f59e0b;
  --firetell-error: #ef4444;

  /* Border Radii */
  --firetell-rounded-xs: 4px;
  --firetell-rounded-sm: 6px;
  --firetell-rounded-md: 8px;
  --firetell-rounded-lg: 12px;
  --firetell-rounded-xl: 16px;
  --firetell-rounded-pill: 9999px;
}
```
