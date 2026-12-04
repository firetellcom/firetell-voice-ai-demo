# Contributing to Firetell Voice AI Browser Demo

Thanks for your interest in contributing! This project is a reference demo for calling a Firetell Voice AI Agent from the browser, and contributions of all sizes are welcome — bug reports, documentation fixes, UI improvements, and new examples alike.

## Ways to contribute

- **Report a bug** — open an issue with steps to reproduce, what you expected, what happened, and your browser/OS. Console output or SDK event logs (from the "Dành cho kỹ sư" panel) help a lot.
- **Suggest an improvement** — open an issue describing the use case before starting larger changes, so we can agree on the approach first.
- **Improve the docs** — typo fixes and clearer explanations can go straight to a pull request.
- **Submit code** — pick an open issue or propose your own change.

## Development setup

Follow the [Quick Start](./README.md#quick-start) in the README. In short:

```bash
git clone https://github.com/firetellcom/firetell-voice-ai-demo.git
cd firetell-voice-ai-demo
npm install
npm run install:all
cp apps/server-api/.env.example apps/server-api/.env   # fill in your Firetell credentials
npm run dev
```

You need a Firetell workspace with an API Key and an outbound Call Flow to place real calls. UI-only changes can be developed without them — the app still loads and shows the configuration notice.

## Making changes

1. Fork the repository and create a branch from `main`:
   ```bash
   git checkout -b fix/short-description
   ```
2. Keep changes focused — one fix or feature per pull request.
3. Match the existing code style: TypeScript, React function components, Tailwind utility classes, and the design tokens in `apps/frontend/src/index.css`.
4. The demo is used mostly on phones (visitors scan a QR code), so check UI changes at mobile width as well as desktop.
5. Before opening a pull request, make sure everything passes:
   ```bash
   npm test
   npm run build
   ```

## Commit messages

We use [Conventional Commits](https://www.conventionalcommits.org/):

```text
feat: add call quality indicator to the active call console
fix: keep phone input visible above the iOS keyboard
docs: clarify outbound Call Flow setup
```

Common types: `feat`, `fix`, `docs`, `refactor`, `style`, `test`, `chore`.

## Pull requests

- Describe what changed and why, and link the related issue (e.g. `Closes #12`).
- Include screenshots or a short recording for UI changes (mobile and desktop if layout is affected).
- Keep the PR up to date with `main`; a maintainer will review and may suggest changes.

## Security

- **Never commit credentials.** `apps/server-api/.env` is git-ignored — keep your `sk-...` API Key Secret, workspace domain, and Call Flow IDs out of code, issues, screenshots, and logs.
- The API Key Secret must only ever live on the backend; changes that expose it to the browser will not be accepted.
- If you find a security vulnerability, please **do not open a public issue**. Report it privately by email to [developers@firetell.com](mailto:developers@firetell.com) instead.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](./LICENSE) of this project.
