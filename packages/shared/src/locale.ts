import { z } from "zod";

export const supportedLocales = ["en", "fr", "es", "de", "uk"] as const;

export const SupportedLocaleSchema = z.enum(supportedLocales);

export type SupportedLocale = z.infer<typeof SupportedLocaleSchema>;

export function normalizeLocale(value?: string | null): SupportedLocale {
  const language = value?.trim().toLowerCase().split(/[-_]/)[0];
  const parsed = SupportedLocaleSchema.safeParse(language);
  return parsed.success ? parsed.data : "en";
}
