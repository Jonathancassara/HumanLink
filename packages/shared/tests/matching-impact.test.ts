import { describe, expect, it } from "vitest";
import {
  baselineImpactEvents,
  createMeetingImpactEvent,
  demoMatch,
  demoProfiles,
  getDemoMatch,
  getDemoProfiles,
  getProfilesForMatch,
  hasSharedAvailability,
  summarizeImpact,
  supportedLocales
} from "../src";

describe("matching", () => {
  it("matches Marie and Adam on a shared time slot", () => {
    const { first, second } = getProfilesForMatch(demoMatch, demoProfiles);
    expect(hasSharedAvailability(first, second)).toBe(true);
    expect(demoMatch.complementaryNeeds).toHaveLength(2);
  });

  it.each(supportedLocales)("keeps localized match data structurally consistent for %s", (locale) => {
    const match = getDemoMatch(locale);
    const { first, second } = getProfilesForMatch(match, getDemoProfiles(locale));

    expect(first.id).toBe("marie");
    expect(second.id).toBe("adam");
    expect(match.explanation.length).toBeGreaterThan(40);
    expect(match.complementaryNeeds).toHaveLength(2);
  });
});

describe("impact", () => {
  it("adds exactly two hours after a meeting", () => {
    const before = summarizeImpact(baselineImpactEvents);
    const after = summarizeImpact([
      ...baselineImpactEvents,
      createMeetingImpactEvent(new Date("2026-07-18T15:00:00.000Z"))
    ]);
    expect(after.humanMinutesCreated - before.humanMinutesCreated).toBe(120);
    expect(after.meetingsCreated - before.meetingsCreated).toBe(1);
  });
});
