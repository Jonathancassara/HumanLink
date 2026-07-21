import {
  analyzeConversationMock,
  ConversationAnalysisSchema,
  type ConversationAnalysis,
  type SupportedLocale
} from "@humanlink/shared";

export type AnalysisSource = "openai" | "api-mock" | "local-demo";

type AnalysisEnvelope = {
  analysis: ConversationAnalysis;
  source: AnalysisSource;
};

const apiUrl = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3333";
const shouldUseApi = process.env.EXPO_PUBLIC_USE_API === "true";

export async function analyzeMessage(
  message: string,
  locale: SupportedLocale
): Promise<AnalysisEnvelope> {
  if (!shouldUseApi) {
    return { analysis: analyzeConversationMock(message, locale), source: "local-demo" };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(`${apiUrl}/conversation/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, locale }),
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`API responded with ${response.status}`);
    }

    const payload = (await response.json()) as { analysis: unknown; source?: unknown };
    const analysis = ConversationAnalysisSchema.parse(payload.analysis);
    const source = payload.source === "openai" ? "openai" : "api-mock";
    return { analysis, source };
  } catch {
    return { analysis: analyzeConversationMock(message, locale), source: "local-demo" };
  } finally {
    clearTimeout(timeout);
  }
}
