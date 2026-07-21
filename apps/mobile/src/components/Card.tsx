import { StyleSheet, View, type ViewProps } from "react-native";
import { colors, radius, spacing } from "@/theme";

type CardProps = ViewProps & {
  tone?: "white" | "mint" | "coral" | "amber" | "lavender";
};

export function Card({ tone = "white", style, ...props }: CardProps) {
  return <View style={[styles.base, styles[tone], style]} {...props} />;
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    elevation: 2
  },
  white: { backgroundColor: colors.white },
  mint: { backgroundColor: colors.mint, borderColor: colors.mintStrong },
  coral: { backgroundColor: colors.coralSoft, borderColor: "#F2C9BF" },
  amber: { backgroundColor: colors.amberSoft, borderColor: "#F3D5A4" },
  lavender: { backgroundColor: colors.lavender, borderColor: "#D8CFEA" }
});
