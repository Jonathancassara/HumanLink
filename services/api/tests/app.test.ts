import { afterEach, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import { ConversationAnalysisSchema, sampleConflictMessage } from "@humanlink/shared";
import { buildApp } from "../src/app.js";

const apps: FastifyInstance[] = [];

afterEach(async () => {
  await Promise.all(apps.splice(0).map((app) => app.close()));
});

async function createTestApp() {
  const app = await buildApp({
    host: "127.0.0.1",
    port: 0,
    useOpenAI: false,
    openAIModel: "gpt-5.6-sol"
  });
  apps.push(app);
  return app;
}

describe("HumanLink API", () => {
  it("returns a schema-valid mock conversation analysis", async () => {
    const app = await createTestApp();
    const response = await app.inject({
      method: "POST",
      url: "/conversation/analyze",
      payload: { message: sampleConflictMessage }
    });
    expect(response.statusCode).toBe(200);
    const payload = response.json();
    expect(payload.source).toBe("api-mock");
    expect(ConversationAnalysisSchema.safeParse(payload.analysis).success).toBe(true);
  });

  it("returns localized conversation and match content", async () => {
    const app = await createTestApp();
    const conversation = await app.inject({
      method: "POST",
      url: "/conversation/analyze",
      payload: {
        message: "Tu ne m’écoutes jamais. J’en ai marre d’essayer de te parler.",
        locale: "fr"
      }
    });
    expect(conversation.statusCode).toBe(200);
    expect(conversation.json().analysis.inferredIntent).toContain("Exprimer");

    const matches = await app.inject({ method: "GET", url: "/matches?locale=uk" });
    expect(matches.statusCode).toBe(200);
    expect(matches.json().profiles[0].displayName).toBe("Марі");
    expect(matches.json().matches[0].explanation).toContain("Адам");

    const explanation = await app.inject({
      method: "POST",
      url: "/matches/marie-adam/explain",
      payload: { locale: "de" }
    });
    expect(explanation.statusCode).toBe(200);
    expect(explanation.json().explanation.explanation).toContain("Französisch");
  });

  it("requires both people to accept before creating two human hours", async () => {
    const app = await createTestApp();
    const first = await app.inject({
      method: "POST",
      url: "/matches/marie-adam/respond",
      payload: { userId: "marie", decision: "accept" }
    });
    expect(first.json().match.status).toBe("pending");

    const second = await app.inject({
      method: "POST",
      url: "/matches/marie-adam/respond",
      payload: { userId: "adam", decision: "accept" }
    });
    expect(second.json().match.status).toBe("accepted");

    const impact = await app.inject({ method: "GET", url: "/impact" });
    expect(impact.json().summary.humanMinutesCreated).toBe(7800);
  });

  it("rejects an unknown profile deterministically", async () => {
    const app = await createTestApp();
    const response = await app.inject({
      method: "POST",
      url: "/matches/marie-adam/respond",
      payload: { userId: "intruder", decision: "accept" }
    });
    expect(response.statusCode).toBe(400);
  });
});
