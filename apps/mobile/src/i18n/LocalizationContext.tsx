import AsyncStorage from "@react-native-async-storage/async-storage";
import { normalizeLocale, supportedLocales, type SupportedLocale } from "@humanlink/shared";
import { useLocales } from "expo-localization";
import { I18n } from "i18n-js";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren
} from "react";
import { Platform } from "react-native";
import { translations, type TranslationKey } from "./translations";

export type LanguagePreference = SupportedLocale | "system";

type LocalizationContextValue = {
  locale: SupportedLocale;
  preference: LanguagePreference;
  setPreference: (preference: LanguagePreference) => Promise<void>;
  t: (key: TranslationKey, options?: Record<string, string | number>) => string;
};

const storageKey = "humanlink.language";
const i18n = new I18n(translations);
i18n.defaultLocale = "en";
i18n.defaultSeparator = "/";
i18n.enableFallback = true;

const LocalizationContext = createContext<LocalizationContextValue | undefined>(undefined);

function isLanguagePreference(value: string | null): value is LanguagePreference {
  return value === "system" || supportedLocales.some((locale) => locale === value);
}

export function LocalizationProvider({ children }: PropsWithChildren) {
  const deviceLocales = useLocales();
  const systemLocale = normalizeLocale(deviceLocales[0]?.languageCode);
  const [preference, setPreferenceState] = useState<LanguagePreference>("system");

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(storageKey)
      .then((stored) => {
        if (active && isLanguagePreference(stored)) {
          setPreferenceState(stored);
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  const locale = preference === "system" ? systemLocale : preference;
  i18n.locale = locale;

  useEffect(() => {
    if (Platform.OS === "web" && typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const setPreference = useCallback(async (next: LanguagePreference) => {
    setPreferenceState(next);
    await AsyncStorage.setItem(storageKey, next);
  }, []);

  const t = useCallback(
    (key: TranslationKey, options?: Record<string, string | number>) =>
      String(i18n.t(key, options)),
    [locale]
  );

  const value = useMemo<LocalizationContextValue>(
    () => ({ locale, preference, setPreference, t }),
    [locale, preference, setPreference, t]
  );

  return <LocalizationContext.Provider value={value}>{children}</LocalizationContext.Provider>;
}

export function useI18n(): LocalizationContextValue {
  const value = useContext(LocalizationContext);
  if (!value) {
    throw new Error("useI18n must be used inside LocalizationProvider");
  }
  return value;
}
