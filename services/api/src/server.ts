import "dotenv/config";
import { buildApp } from "./app.js";
import { readConfig } from "./config.js";

const config = readConfig();
const app = await buildApp(config);

try {
  await app.listen({ host: config.host, port: config.port });
  console.log(`HumanLink API ready on http://${config.host}:${config.port} (${config.useOpenAI ? "OpenAI" : "mock"} mode)`);
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
