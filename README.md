# HumanLink

> Artificial intelligence can also help us understand one another, meet, and care for each other.

HumanLink is an iOS, Android, and web prototype built for OpenAI Build Week. The app does not try to maximize screen time: it helps people create **real human time**.

![HumanLink application journey](outputs/humanlink-hackathon/HumanLink_App_Screenshots.png)

![HumanLink application journey](outputs/humanlink-hackathon/HumanLink_App_Screenshots.png)

## What the prototype demonstrates

- **Conversation Guardian** analyzes a tense message and suggests three rewrites without ever blocking the original.
- **Human Connector** presents a fictional, consent-based connection between Marie and Adam without revealing an exact address.
- **Humanity Pulse** measures collective impact only, with `Human Time Created` as its primary metric.
- **Stable demo mode**: the entire journey works offline and without an API key.
- **Five runtime languages**: English, French, Spanish, German, and Ukrainian.

## Localization

HumanLink follows the device language by default. A persistent manual selector is available under **Profile → Language**, with these choices:

- English (`en`)
- French (`fr`)
- Spanish (`es`)
- German (`de`)
- Ukrainian (`uk`)

The complete interface, accessibility labels, fictional profiles, matching explanations, Conversation Guardian output, and OpenAI prompts are localized. Source code and project documentation remain in English. The native iOS and Android manifests also declare all five supported locales, so installed builds can expose per-app language settings.

## Architecture

```text
apps/
  mobile/          Expo Router app for iOS, Android, and web
  web/             Web entry point and project presentation
services/
  api/             Fastify REST API and optional OpenAI integration
packages/
  shared/          Shared types, Zod schemas, data, and business logic
docs/
  DEMO.md          Three-minute demo script
  SAFETY.md        Safety, consent, and privacy principles
```

The mobile client never receives an OpenAI API key. When AI mode is enabled, it calls the Fastify service, which uses the OpenAI Responses API and validates the model's structured response with Zod. Demo mode remains deterministic and fully usable without network access.

The mobile client never receives an OpenAI API key. When AI mode is enabled, it calls the Fastify service, which uses the OpenAI Responses API and validates the model's structured response with Zod. Demo mode remains deterministic and fully usable without network access.

## Requirements

- Node.js 22.13 or later
- npm 11 or later
- Optional: Expo Go on an iOS or Android phone

## Quick start — demo mode without an API key

```bash
npm install
npm run dev:mobile
```

In the Expo terminal, press `w` for the browser, `a` for Android, or scan the QR code with Expo Go. The full story uses local fictional data.

## Run with the local API

1. Copy `.env.example` to `.env`.
2. Keep `USE_OPENAI=false` to use the API's deterministic engine.
3. Start the API:

```bash
npm run dev:api
```

4. In `apps/mobile/.env`, set:

```dotenv
EXPO_PUBLIC_USE_API=true
EXPO_PUBLIC_API_URL=http://localhost:3333
```

On a physical phone, replace `localhost` with your computer's local IP address.

## Enable OpenAI

The key stays on the server only. In the root `.env` file:

```dotenv
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-5.6-sol
USE_OPENAI=true
```

The API uses the Responses API with Zod-validated structured output. If the key is missing, `USE_OPENAI` is `false`, or the request fails, the mock engine takes over to keep the demo reliable. Never place the key in `apps/mobile` or in an `EXPO_PUBLIC_*` variable.

## How GPT-5.6 contributes

GPT-5.6 Sol is used for two bounded, explainable tasks:

- suggesting three calmer rewrites of a message while preserving the user's right to send the original;
- explaining why two fictional people may be a good match using only consented profile fields.

The model does not decide whether people meet, share a location, block, report, or grant consent. Those actions always remain explicit human choices. Structured output validation and a deterministic fallback make the experience testable even when the model or network is unavailable.

## How Codex accelerated the project

Codex was used as an active engineering collaborator throughout the build:

- transformed the initial product brief into an Expo, Fastify, and shared-TypeScript monorepo;
- implemented the end-to-end mobile journey, responsive web preview, and five-language localization;
- designed the GPT-5.6 integration, Zod schemas, deterministic fallback, and safety boundaries;
- generated and ran linting, type checks, and automated API and business-logic tests;
- prepared the README, safety notes, demo script, screenshots, pitch deck, PDF, and submission copy;
- iterated from browser-based visual inspection to fix navigation, layout, and translation issues.

Key decisions made with Codex included keeping the API key server-side, never letting AI control consent, avoiding exact-address disclosure, using fictional demo data, and providing an offline mode so judges can always complete the story.

## How GPT-5.6 contributes

GPT-5.6 Sol is used for two bounded, explainable tasks:

- suggesting three calmer rewrites of a message while preserving the user's right to send the original;
- explaining why two fictional people may be a good match using only consented profile fields.

The model does not decide whether people meet, share a location, block, report, or grant consent. Those actions always remain explicit human choices. Structured output validation and a deterministic fallback make the experience testable even when the model or network is unavailable.

## How Codex accelerated the project

Codex was used as an active engineering collaborator throughout the build:

- transformed the initial product brief into an Expo, Fastify, and shared-TypeScript monorepo;
- implemented the end-to-end mobile journey, responsive web preview, and five-language localization;
- designed the GPT-5.6 integration, Zod schemas, deterministic fallback, and safety boundaries;
- generated and ran linting, type checks, and automated API and business-logic tests;
- prepared the README, safety notes, demo script, screenshots, pitch deck, PDF, and submission copy;
- iterated from browser-based visual inspection to fix navigation, layout, and translation issues.

Key decisions made with Codex included keeping the API key server-side, never letting AI control consent, avoiding exact-address disclosure, using fictional demo data, and providing an offline mode so judges can always complete the story.

## Quality checks

```bash
npm run lint
npm run typecheck
npm test
```

## Useful endpoints

- `GET /health`
- `POST /conversation/analyze` — accepts `{ "message": "…", "locale": "fr" }`
- `GET /matches` — accepts `?locale=fr`
- `POST /matches/:id/explain` — accepts `{ "locale": "fr" }`
- `POST /matches/:id/respond`
- `GET /impact`
- `POST /demo/reset`

## Guardrails

AI explains and suggests; it never decides consent, permissions, location sharing, blocking, or reporting. See [`docs/SAFETY.md`](docs/SAFETY.md) for details.

## Hackathon materials

- [Three-minute demo script](docs/DEMO.md)
- [Pitch text](outputs/humanlink-hackathon/HumanLink_3-Minute_Pitch.md)
- [Submission copy](outputs/humanlink-hackathon/HumanLink_Hackathon_Submission.md)
- [Presentation (PowerPoint)](outputs/humanlink-hackathon/HumanLink_Hackathon_Presentation.pptx)
- [Presentation (PDF)](outputs/humanlink-hackathon/HumanLink_Hackathon_Presentation.pdf)
- [Demo storyboard](outputs/humanlink-hackathon/HumanLink_Demo_Storyboard.pptx)
- [Application screenshots](outputs/humanlink-hackathon/screenshots)

The final Devpost demo should be uploaded to YouTube with audible English narration and kept under three minutes.

## License

HumanLink is released under the [MIT License](LICENSE).

## Hackathon materials

- [Three-minute demo script](docs/DEMO.md)
- [Pitch text](outputs/humanlink-hackathon/HumanLink_3-Minute_Pitch.md)
- [Submission copy](outputs/humanlink-hackathon/HumanLink_Hackathon_Submission.md)
- [Presentation (PowerPoint)](outputs/humanlink-hackathon/HumanLink_Hackathon_Presentation.pptx)
- [Presentation (PDF)](outputs/humanlink-hackathon/HumanLink_Hackathon_Presentation.pdf)
- [Demo storyboard](outputs/humanlink-hackathon/HumanLink_Demo_Storyboard.pptx)
- [Application screenshots](outputs/humanlink-hackathon/screenshots)

The final Devpost demo should be uploaded to YouTube with audible English narration and kept under three minutes.

## License

HumanLink is released under the [MIT License](LICENSE).
