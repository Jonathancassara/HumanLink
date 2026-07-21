import { Pressable, StyleSheet, Text, View } from "react-native";
import {
  useI18n,
  type LanguagePreference
} from "@/i18n/LocalizationContext";
import { colors, radius, spacing } from "@/theme";

const languageOptions: { value: LanguagePreference; label: string }[] = [
  { value: "system", label: "" },
  { value: "en", label: "English" },
  { value: "fr", label: "Français" },
  { value: "es", label: "Español" },
  { value: "de", label: "Deutsch" },
  { value: "uk", label: "Українська" }
];

export function LanguageSelector() {
  const { preference, setPreference, t } = useI18n();

  return (
    <View style={styles.options}>
      {languageOptions.map((option) => {
        const selected = preference === option.value;
        const label = option.value === "system" ? t("common.systemDefault") : option.label;
        return (
          <Pressable
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={selected ? `${label}, ${t("language.selected")}` : label}
            key={option.value}
            onPress={() => void setPreference(option.value)}
            style={({ pressed }) => [
              styles.option,
              selected && styles.selected,
              pressed && styles.pressed
            ]}
          >
            <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
            <View style={[styles.radio, selected && styles.radioSelected]}>
              {selected ? <View style={styles.dot} /> : null}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  options: { marginTop: spacing.sm, gap: spacing.xs },
  option: {
    minHeight: 46,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.white
  },
  selected: { borderColor: colors.primary, backgroundColor: colors.mint },
  pressed: { opacity: 0.72 },
  label: { color: colors.ink, fontSize: 14, lineHeight: 20, fontWeight: "600" },
  selectedLabel: { color: colors.primary, fontWeight: "800" },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.muted,
    alignItems: "center",
    justifyContent: "center"
  },
  radioSelected: { borderColor: colors.primary },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary }
});
