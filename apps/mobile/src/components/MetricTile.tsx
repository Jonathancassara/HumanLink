import { StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing } from "@/theme";

export function MetricTile({ value, label, tone = "mint" }: { value: string; label: string; tone?: "mint" | "coral" | "amber" | "lavender" }) {
  return (
    <View style={[styles.base, styles[tone]]}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { width: "48%", minHeight: 112, padding: spacing.md, borderRadius: radius.md, justifyContent: "space-between" },
  mint: { backgroundColor: colors.mint },
  coral: { backgroundColor: colors.coralSoft },
  amber: { backgroundColor: colors.amberSoft },
  lavender: { backgroundColor: colors.lavender },
  value: { color: colors.ink, fontSize: 27, lineHeight: 32, fontWeight: "800" },
  label: { color: colors.muted, fontSize: 13, lineHeight: 18, fontWeight: "600" }
});
