import type { MatchProposal, UserProfile } from "./schemas";

export function getProfileById(id: string, profiles: UserProfile[]): UserProfile | undefined {
  return profiles.find((profile) => profile.id === id);
}
export function getProfilesForMatch(
  match: MatchProposal,
  profiles: UserProfile[]
): { first: UserProfile; second: UserProfile } {
  const first = getProfileById(match.firstUserId, profiles);
  const second = getProfileById(match.secondUserId, profiles);

  if (!first || !second) {
    throw new Error("Match proposal references an unknown profile.");
  }

  return { first, second };
}

export function hasSharedAvailability(first: UserProfile, second: UserProfile): boolean {
  return first.availability.some((slot) => second.availability.includes(slot));
}
