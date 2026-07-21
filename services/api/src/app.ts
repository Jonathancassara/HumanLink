import Fastify, { type FastifyInstance } from "fastify";
import cors from "@fastify/cors";
import {
  ConversationRequestSchema,
  getDemoMatch,
  getDemoProfiles,
  getProfilesForMatch,
  LocaleRequestSchema,
  MatchResponseRequestSchema,
  summarizeImpact
} from "@humanlink/shared";
import { readConfig, type ApiConfig } from "./config.js";
import { HumanLinkAI } from "./openai-service.js";
import { DemoStore } from "./store.js";

export async function buildApp(config: ApiConfig = readConfig()): Promise<FastifyInstance> {
  const app = Fastify({ logger: false });
  const store = new DemoStore();
  const ai = new HumanLinkAI(config);

  await app.register(cors, { origin: true });

  app.get("/health", async () => ({
    status: "ok",
    mode: config.useOpenAI ? "openai" : "mock",
    model: config.useOpenAI ? config.openAIModel : null
  }));

  app.post("/conversation/analyze", async (request, reply) => {
    const parsed = ConversationRequestSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({
        error: "invalid_message",
        message: "The message must contain between 3 and 3,000 characters."
      });
    }

    const result = await ai.analyzeConversation(parsed.data.message, parsed.data.locale);
    return { analysis: result.value, source: result.source === "openai" ? "openai" : "api-mock" };
  });

  app.get("/matches", async (request, reply) => {
    const parsed = LocaleRequestSchema.safeParse(request.query);
    if (!parsed.success) {
      return reply.status(400).send({ error: "invalid_locale" });
    }
    const locale = parsed.data.locale;
    const match = { ...getDemoMatch(locale), status: store.getMatch().status };
    return { matches: [match], profiles: getDemoProfiles(locale) };
  });

  app.post("/matches/:id/explain", async (request, reply) => {
    const { id } = request.params as { id: string };
    const match = store.getMatch();
    if (id !== match.id) {
      return reply.status(404).send({ error: "match_not_found" });
    }
    const parsed = LocaleRequestSchema.safeParse(request.body ?? {});
    if (!parsed.success) {
      return reply.status(400).send({ error: "invalid_locale" });
    }
    const profiles = getDemoProfiles(parsed.data.locale);
    const localizedMatch = { ...getDemoMatch(parsed.data.locale), status: match.status };
    const { first, second } = getProfilesForMatch(localizedMatch, profiles);
    const result = await ai.explainMatch(first, second, parsed.data.locale);
    return { explanation: result.value, source: result.source === "openai" ? "openai" : "api-mock" };
  });

  app.post("/matches/:id/respond", async (request, reply) => {
    const { id } = request.params as { id: string };
    if (id !== store.getMatch().id) {
      return reply.status(404).send({ error: "match_not_found" });
    }
    const parsed = MatchResponseRequestSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ error: "invalid_response" });
    }
    try {
      const storedMatch = store.respond(parsed.data.userId, parsed.data.decision);
      const match = { ...getDemoMatch(parsed.data.locale), status: storedMatch.status };
      return {
        match,
        consent: match.status === "accepted" ? "mutual" : match.status === "declined" ? "declined" : "waiting_for_other_person"
      };
    } catch {
      return reply.status(400).send({ error: "user_not_in_match" });
    }
  });

  app.get("/impact", async () => ({
    summary: summarizeImpact(store.getImpactEvents()),
    events: store.getImpactEvents()
  }));

  app.post("/demo/reset", async () => {
    store.reset();
    return { reset: true };
  });

  return app;
}
