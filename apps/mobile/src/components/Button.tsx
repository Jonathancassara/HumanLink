import { ActivityIndicator, Pressable, StyleSheet, Text, type PressableProps } from "react-native";
import { colors, radius, spacing } from "@/theme";

type ButtonProps = PressableProps & {
  label: string;
  variant?: "primary" | "secondary" | "quiet" | "danger";
  loading?: boolean;
};

export function Button({
  label,
  variant = "primary",
  loading = false,
  disabled,
  style,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      style={(state) => [
        styles.base,
        styles[variant],
        state.pressed && styles.pressed,
        isDisabled && styles.disabled,
        typeof style === "function" ? style(state) : style
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === "primary" ? colors.white : colors.primary} />
      ) : (
        <Text style={[styles.label, variant !== "primary" && styles.labelDark]}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 54,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: "transparent"
  },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.mint, borderColor: colors.mintStrong },
  quiet: { backgroundColor: colors.white, borderColor: colors.border },
  danger: { backgroundColor: colors.coralSoft, borderColor: "#F3C1B5" },
  label: { color: colors.white, fontSize: 16, lineHeight: 22, fontWeight: "700" },
  labelDark: { color: colors.ink },
  pressed: { opacity: 0.8, transform: [{ scale: 0.99 }] },
  disabled: { opacity: 0.5 }
});
