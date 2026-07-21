export type ApiConfig = {
  host: string;
  port: number;
  useOpenAI: boolean;
  openAIKey?: string;
  openAIModel: string;
};

export function readConfig(environment: NodeJS.ProcessEnv = process.env): ApiConfig {
  const parsedPort = Number(environment.PORT ?? 3333);
  return {
    host: environment.HOST ?? "0.0.0.0",
    port: Number.isFinite(parsedPort) ? parsedPort : 3333,
    useOpenAI: environment.USE_OPENAI === "true" && Boolean(environment.OPENAI_API_KEY),
    openAIKey: environment.OPENAI_API_KEY,
    openAIModel: environment.OPENAI_MODEL ?? "gpt-5.6-sol"
  };
}
