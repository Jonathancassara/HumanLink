# HumanLink — Hackathon Submission Notes

## One-line description

HumanLink uses AI to help people communicate with more care, discover consent-based local connections, and measure the real human time created when screens make way for people.

## The problem

Most digital products optimize clicks, reactions, views, and time on screen. Those metrics describe attention, not human connection. HumanLink explores a different product incentive: helping people understand one another, meet safely, and spend useful time together offline.

## What the prototype demonstrates

- **Conversation Guardian** analyzes a tense message and offers calmer, more empathetic, and direct-but-respectful rewrites. It never blocks or replaces the original.
- **Human Connector** explains why two fictional adult profiles have complementary needs, while keeping consent explicit and location approximate.
- **Humanity Pulse** measures collective impact through `Human Time Created`, without personal scores or leaderboards.
- **Five runtime languages**: English, French, Spanish, German, and Ukrainian.
- **Stable demo mode**: the complete story works without an API key, so a live demonstration remains reliable.

## How OpenAI is used

The Fastify API uses the OpenAI Responses API for two bounded tasks:

1. Conversation analysis and three communication rewrites.
2. A concise explanation of a proposed match based only on supplied profile data.

Every OpenAI response is parsed into a Zod-validated schema before the application uses it. If OpenAI is disabled or a request fails, a deterministic local engine supplies the demo response.

The model does **not** decide consent, permissions, exact location sharing, blocking, reporting, deletion, or sanctions. The product principle is simple: **AI suggests and explains; people and deterministic rules decide.**

## Safety and privacy

- Mutual consent is required before a meeting is confirmed.
- Location is approximate until both people choose to share more.
- Neutral public meeting places are recommended first.
- Blocking, reporting, export, and deletion remain deterministic product actions.
- Conversation Guardian uses cautious language and makes no medical or psychological diagnosis.
- The original message is always available; HumanLink never sends a rewrite automatically.

## Technology

- Expo 57, React Native, Expo Router, and React Native Web
- Fastify REST API
- OpenAI JavaScript SDK and Responses API
- Zod schemas and structured outputs
- TypeScript monorepo with shared business logic
- Vitest, ESLint, and TypeScript checks

## Three-minute demo flow

1. Open HumanLink and state the promise: “Less screen time. More time together.”
2. Show the home screen and explain `Human Time Created`.
3. Open the Marie and Adam proposal and explain their complementary needs.
4. Confirm mutual consent and show the `+2 hrs` impact event.
5. Open Conversation Guardian, analyze the sample message, and show the safer rewrites.
6. Open Humanity Pulse and close on collective impact rather than engagement.

## Test on iOS

1. Install **Expo Go** on the iPhone.
2. From the repository root, run `npm install` and then `npm run dev:mobile`.
3. Scan the Expo QR code with the iPhone camera or Expo Go.
4. Keep the phone and development computer on the same local network.
5. If the local API is enabled, set `EXPO_PUBLIC_API_URL` to the computer’s local network IP address instead of `localhost`.

For an iOS simulator, run `npm run dev:mobile` on macOS and press `i` in the Expo terminal.

## Prototype scope and disclosure

Profiles, meetings, and impact figures shown in the demo are fictional. The prototype does not yet implement production authentication, identity verification, moderation operations, or a production database. Those are explicit next steps, not simulated capabilities.

## Included deliverables

- `HumanLink_Hackathon_Presentation.pptx` — editable seven-slide presentation with speaker notes
- `HumanLink_Hackathon_Presentation.pdf` — presentation-ready PDF
- `HumanLink_3-Minute_Pitch.md` — complete spoken pitch
- `HumanLink_Demo_Video.mp4` — 56-second, 1080p, captioned demonstration
- `HumanLink_Demo_Storyboard.pptx` — editable source storyboard for the video
- `HumanLink_App_Screenshots.png` and `screenshots/` — contact sheet and eight original captures
