import {
  baselineImpactEvents,
  createMeetingImpactEvent,
  getDemoMatch,
  type ConversationAnalysis,
  type HumanImpactEvent,
  type MatchProposal
} from "@humanlink/shared";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type PropsWithChildren
} from "react";
import { analyzeMessage, type AnalysisSource } from "@/services/humanlink-api";
import { useI18n } from "@/i18n/LocalizationContext";

type SafetyPreferences = {
  publicPlace: boolean;
  approximateLocationOnly: boolean;
  notifyTrustedPerson: boolean;
  usePseudonym: boolean;
};

type DemoContextValue = {
  analysis?: ConversationAnalysis;
  analysisSource?: AnalysisSource;
  originalMessage: string;
  analyze: (message: string) => Promise<void>;
  match: MatchProposal;
  impactEvents: HumanImpactEvent[];
  acceptMatch: () => void;
  declineMatch: () => void;
  preferences: SafetyPreferences;
  setPreference: (key: keyof SafetyPreferences, value: boolean) => void;
  resetDemo: () => void;
};

const initialPreferences: SafetyPreferences = {
  publicPlace: true,
  approximateLocationOnly: true,
  notifyTrustedPerson: true,
  usePseudonym: false
};

const DemoContext = createContext<DemoContextValue | undefined>(undefined);

export function DemoProvider({ children }: PropsWithChildren) {
  const { locale } = useI18n();
  const [analysis, setAnalysis] = useState<ConversationAnalysis>();
  const [analysisSource, setAnalysisSource] = useState<AnalysisSource>();
  const [originalMessage, setOriginalMessage] = useState("");
  const [matchStatus, setMatchStatus] = useState<MatchProposal["status"]>("pending");
  const [impactEvents, setImpactEvents] = useState<HumanImpactEvent[]>(baselineImpactEvents);
  const [preferences, setPreferences] = useState(initialPreferences);

  const match = useMemo<MatchProposal>(
    () => ({ ...getDemoMatch(locale), status: matchStatus }),
    [locale, matchStatus]
  );

  const analyze = useCallback(async (message: string) => {
    setOriginalMessage(message);
    const result = await analyzeMessage(message, locale);
    setAnalysis(result.analysis);
    setAnalysisSource(result.source);
  }, [locale]);

  const acceptMatch = useCallback(() => {
    setMatchStatus("accepted");
    setImpactEvents((current) => {
      if (current.some((event) => event.id === "demo-meeting")) {
        return current;
      }
      return [
        ...current,
        { ...createMeetingImpactEvent(), id: "demo-meeting" }
      ];
    });
  }, []);

  const declineMatch = useCallback(() => {
    setMatchStatus("declined");
  }, []);

  const setPreference = useCallback((key: keyof SafetyPreferences, value: boolean) => {
    setPreferences((current) => ({ ...current, [key]: value }));
  }, []);

  const resetDemo = useCallback(() => {
    setAnalysis(undefined);
    setAnalysisSource(undefined);
    setOriginalMessage("");
    setMatchStatus("pending");
    setImpactEvents(baselineImpactEvents);
    setPreferences(initialPreferences);
  }, []);

  const value = useMemo<DemoContextValue>(
    () => ({
      analysis,
      analysisSource,
      originalMessage,
      analyze,
      match,
      impactEvents,
      acceptMatch,
      declineMatch,
      preferences,
      setPreference,
      resetDemo
    }),
    [
      analysis,
      analysisSource,
      originalMessage,
      analyze,
      match,
      impactEvents,
      acceptMatch,
      declineMatch,
      preferences,
      setPreference,
      resetDemo
    ]
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo(): DemoContextValue {
  const value = useContext(DemoContext);
  if (!value) {
    throw new Error("useDemo must be used inside DemoProvider");
  }
  return value;
}
