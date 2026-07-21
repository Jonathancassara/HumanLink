import { useRouter, type Href } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing } from "@/theme";
import { useI18n } from "@/i18n/LocalizationContext";
import type { TranslationKey } from "@/i18n/translations";

const items: { labelKey: TranslationKey; icon: string; href: Href; key: string }[] = [
  { labelKey: "nav.home", icon: "⌂", href: "/home", key: "home" },
  { labelKey: "nav.guardian", icon: "♡", href: "/guardian", key: "guardian" },
  { labelKey: "nav.matches", icon: "↔", href: "/matches", key: "matches" },
  { labelKey: "nav.impact", icon: "+", href: "/pulse", key: "pulse" }
];

export function AppNav({ active }: { active: string }) {
  const router = useRouter();
  const { t } = useI18n();
  return (
    <View style={styles.wrapper} accessibilityRole="tablist">
      {items.map((item) => {
        const selected = active === item.key;
        const label = t(item.labelKey);
        return (
          <Pressable
            key={item.key}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={label}
            onPress={() => router.replace(item.href)}
            style={({ pressed }) => [styles.item, selected && styles.selected, pressed && styles.pressed]}
          >
            <Text style={[styles.icon, selected && styles.selectedText]}>{item.icon}</Text>
            <Text numberOfLines={1} style={[styles.label, selected && styles.selectedText]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: spacing.xs,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
    gap: spacing.xs
  },
  item: { flex: 1, alignItems: "center", minHeight: 52, justifyContent: "center", borderRadius: radius.md },
  selected: { backgroundColor: colors.mint },
  pressed: { opacity: 0.7 },
  icon: { color: colors.muted, fontSize: 21, lineHeight: 23, fontWeight: "800" },
  label: { color: colors.muted, fontSize: 10, lineHeight: 14, fontWeight: "600", marginTop: 2 },
  selectedText: { color: colors.primary }
});
