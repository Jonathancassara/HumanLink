import {
  baselineImpactEvents,
  createMeetingImpactEvent,
  demoMatch,
  type HumanImpactEvent,
  type MatchProposal
} from "@humanlink/shared";

export class DemoStore {
  private match: MatchProposal = { ...demoMatch };
  private impactEvents: HumanImpactEvent[] = [...baselineImpactEvents];
  private acceptances = new Set<string>();

  getMatch(): MatchProposal {
    return { ...this.match };
  }

  getImpactEvents(): HumanImpactEvent[] {
    return [...this.impactEvents];
  }

  respond(userId: string, decision: "accept" | "decline"): MatchProposal {
    const validUsers = new Set([this.match.firstUserId, this.match.secondUserId]);
    if (!validUsers.has(userId)) {
      throw new Error("Unknown user for this match proposal.");
    }

    if (decision === "decline") {
      this.match = { ...this.match, status: "declined" };
      this.acceptances.clear();
      return this.getMatch();
    }

    if (this.match.status === "declined") {
      this.match = { ...this.match, status: "pending" };
    }
    this.acceptances.add(userId);

    if (this.acceptances.size === 2) {
      this.match = { ...this.match, status: "accepted" };
      if (!this.impactEvents.some((event) => event.id === "api-demo-meeting")) {
        this.impactEvents.push({ ...createMeetingImpactEvent(), id: "api-demo-meeting" });
      }
    }

    return this.getMatch();
  }

  reset(): void {
    this.match = { ...demoMatch };
    this.impactEvents = [...baselineImpactEvents];
    this.acceptances.clear();
  }
}
