import { describe, expect, it } from "vitest";
import {
  analyzeConversationMock,
  ConversationAnalysisSchema,
  getSampleConflictMessage,
  normalizeLocale,
  supportedLocales,
  sampleConflictMessage
} from "../src";

describe("analyzeConversationMock", () => {
  it("identifies a tense message and returns three valid alternatives", () => {
    const result = analyzeConversationMock(sampleConflictMessage);

    expect(result.tensionLevel).toBeGreaterThanOrEqual(60);
    expect(result.suggestedMessages).toHaveLength(3);
    expect(ConversationAnalysisSchema.safeParse(result).success).toBe(true);
  });

  it("never mutates or returns an empty set of suggestions", () => {
    const original = "Could you remind me when you are available?";
    const result = analyzeConversationMock(original);

    expect(original).toBe("Could you remind me when you are available?");
    expect(result.suggestedMessages.length).toBeGreaterThan(0);
  });

  it.each(supportedLocales)("returns a valid localized analysis for %s", (locale) => {
    const result = analyzeConversationMock(getSampleConflictMessage(locale), locale);

    expect(result.tensionLevel).toBeGreaterThanOrEqual(60);
    expect(result.suggestedMessages).toHaveLength(3);
    expect(ConversationAnalysisSchema.safeParse(result).success).toBe(true);
  });

  it("normalizes regional device locales and falls back to English", () => {
    expect(normalizeLocale("uk-UA")).toBe("uk");
    expect(normalizeLocale("fr_CA")).toBe("fr");
    expect(normalizeLocale("it-IT")).toBe("en");
  });
});
