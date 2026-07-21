import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import {
  analyzeConversationMock,
  ConversationAnalysisSchema,
  getDemoMatch,
  MatchExplanationSchema,
  type ConversationAnalysis,
  type MatchExplanation,
  type SupportedLocale,
  type UserProfile
} from "@humanlink/shared";
import type { ApiConfig } from "./config.js";

export type ProviderResult<T> = {
  value: T;
  source: "openai" | "mock";
};

const conversationInstructions = `You are Conversation Guardian for HumanLink.
Analyze the message as a communication aid, never as a medical or psychological diagnosis.
Describe a possible tone and intent using cautious language. Do not shame or censor the author.
Return three useful rewrites: calmer, more empathetic, and direct but respectful.
The user always remains free to keep the original message.`;

const matchInstructions = `You explain a proposed HumanLink connection between two fictional adult profiles.
Identify only genuine common interests and complementary needs present in the supplied data.
Suggest a neutral public meeting place without inventing an exact private address.
Never infer sensitive traits, trustworthiness, morality, or safety. Do not decide consent.`;

const languageNames: Record<SupportedLocale, string> = {
  en: "English",
  fr: "French",
  es: "Spanish",
  de: "German",
  uk: "Ukrainian"
};

function localizedInstructions(instructions: string, locale: SupportedLocale): string {
  return `${instructions}\nRespond in ${languageNames[locale]}. Every user-facing string field must use that language.`;
}

export class HumanLinkAI {
  private client?: OpenAI;

  constructor(private readonly config: ApiConfig) {
    if (config.useOpenAI && config.openAIKey) {
      this.client = new OpenAI({ apiKey: config.openAIKey });
    }
  }

  async analyzeConversation(
    message: string,
    locale: SupportedLocale = "en"
  ): Promise<ProviderResult<ConversationAnalysis>> {
    if (!this.client) {
      return { value: analyzeConversationMock(message, locale), source: "mock" };
    }

    try {
      const response = await this.client.responses.parse({
        model: this.config.openAIModel,
        instructions: localizedInstructions(conversationInstructions, locale),
        input: message,
        text: {
          format: zodTextFormat(ConversationAnalysisSchema, "conversation_analysis")
        }
      });

      if (!response.output_parsed) {
        throw new Error("OpenAI returned no parsed conversation analysis.");
      }
      return { value: response.output_parsed, source: "openai" };
    } catch (error) {
      console.warn("OpenAI conversation analysis failed; using deterministic fallback.", error);
      return { value: analyzeConversationMock(message, locale), source: "mock" };
    }
  }

  async explainMatch(
    first: UserProfile,
    second: UserProfile,
    locale: SupportedLocale = "en"
  ): Promise<ProviderResult<MatchExplanation>> {
    const localizedMatch = getDemoMatch(locale);
    const fallback: MatchExplanation = {
      commonInterests: localizedMatch.commonInterests,
      complementaryNeeds: localizedMatch.complementaryNeeds,
      explanation: localizedMatch.explanation,
      suggestedPublicPlace: localizedMatch.suggestedPublicPlace
    };

    if (!this.client) {
      return { value: fallback, source: "mock" };
    }

    try {
      const response = await this.client.responses.parse({
        model: this.config.openAIModel,
        instructions: localizedInstructions(matchInstructions, locale),
        input: JSON.stringify({ first, second }),
        text: {
          format: zodTextFormat(MatchExplanationSchema, "match_explanation")
        }
      });
      if (!response.output_parsed) {
        throw new Error("OpenAI returned no parsed match explanation.");
      }
      return { value: response.output_parsed, source: "openai" };
    } catch (error) {
      console.warn("OpenAI match explanation failed; using deterministic fallback.", error);
      return { value: fallback, source: "mock" };
    }
  }
}
