import { z } from "zod";
import { SupportedLocaleSchema } from "./locale";

export const UserProfileSchema = z.object({
  id: z.string(),
  displayName: z.string(),
  ageRange: z.string(),
  approximateLocation: z.object({
    city: z.string(),
    district: z.string().optional()
  }),
  languages: z.array(z.string()),
  interests: z.array(z.string()),
  skillsOffered: z.array(z.string()),
  helpRequested: z.array(z.string()),
  availability: z.array(z.string()),
  safetyPreferences: z.array(z.string())
});

export const MatchProposalSchema = z.object({
  id: z.string(),
  firstUserId: z.string(),
  secondUserId: z.string(),
  compatibilityScore: z.number().min(0).max(100),
  commonInterests: z.array(z.string()),
  complementaryNeeds: z.array(z.string()),
  explanation: z.string(),
  suggestedPublicPlace: z.string(),
  status: z.enum(["pending", "accepted", "declined"])
});

export const SuggestedMessageSchema = z.object({
  label: z.string(),
  text: z.string()
});

export const ConversationAnalysisSchema = z.object({
  detectedTone: z.array(z.string()),
  tensionLevel: z.number().int().min(0).max(100),
  possibleMisunderstandings: z.array(z.string()),
  inferredIntent: z.string(),
  suggestedMessages: z.array(SuggestedMessageSchema).min(1).max(4)
});

export const HumanImpactEventSchema = z.object({
  id: z.string(),
  type: z.enum([
    "conversation_improved",
    "meeting_created",
    "volunteering",
    "conflict_avoided"
  ]),
  humanMinutesCreated: z.number().int().min(0),
  createdAt: z.string().datetime()
});

export const MatchExplanationSchema = z.object({
  commonInterests: z.array(z.string()),
  complementaryNeeds: z.array(z.string()),
  explanation: z.string(),
  suggestedPublicPlace: z.string()
});

export const ConversationRequestSchema = z.object({
  message: z.string().trim().min(3).max(3000),
  locale: SupportedLocaleSchema.optional().default("en")
});

export const LocaleRequestSchema = z.object({
  locale: SupportedLocaleSchema.optional().default("en")
});

export const MatchResponseRequestSchema = z.object({
  userId: z.string(),
  decision: z.enum(["accept", "decline"]),
  locale: SupportedLocaleSchema.optional().default("en")
});

export type UserProfile = z.infer<typeof UserProfileSchema>;
export type MatchProposal = z.infer<typeof MatchProposalSchema>;
export type ConversationAnalysis = z.infer<typeof ConversationAnalysisSchema>;
export type HumanImpactEvent = z.infer<typeof HumanImpactEventSchema>;
export type MatchExplanation = z.infer<typeof MatchExplanationSchema>;
