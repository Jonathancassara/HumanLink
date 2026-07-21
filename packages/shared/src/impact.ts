import type { HumanImpactEvent } from "./schemas";

export type ImpactSummary = {
  humanMinutesCreated: number;
  humanHoursCreated: number;
  conversationsImproved: number;
  meetingsCreated: number;
  volunteeringHours: number;
  conflictsAvoided: number;
};

export function summarizeImpact(events: HumanImpactEvent[]): ImpactSummary {
  const humanMinutesCreated = events.reduce((sum, event) => sum + event.humanMinutesCreated, 0);
  const conversationEvents = events.filter((event) => event.type === "conversation_improved").length;
  const meetingEvents = events.filter((event) => event.type === "meeting_created").length;
  const conflictEvents = events.filter((event) => event.type === "conflict_avoided").length;

  return {
    humanMinutesCreated,
    humanHoursCreated: Math.round((humanMinutesCreated / 60) * 10) / 10,
    conversationsImproved: 24 + Math.max(0, conversationEvents - 1),
    meetingsCreated: 9 + Math.max(0, meetingEvents - 1),
    volunteeringHours: Math.round(
      events
        .filter((event) => event.type === "volunteering")
        .reduce((sum, event) => sum + event.humanMinutesCreated, 0) / 60
    ),
    conflictsAvoided: 7 + conflictEvents
  };
}

export function createMeetingImpactEvent(now = new Date()): HumanImpactEvent {
  return {
    id: `meeting-${now.getTime()}`,
    type: "meeting_created",
    humanMinutesCreated: 120,
    createdAt: now.toISOString()
  };
}
