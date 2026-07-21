import { StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing } from "@/theme";

export function Badge({ label, tone = "mint" }: { label: string; tone?: "mint" | "coral" | "amber" }) {
  return (
    <View style={[styles.base, styles[tone]]}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: "flex-start",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill
  },
  mint: { backgroundColor: colors.mint },
  coral: { backgroundColor: colors.coralSoft },
  amber: { backgroundColor: colors.amberSoft },
  text: { color: colors.ink, fontSize: 12, lineHeight: 16, fontWeight: "700" }
});
