import { StyleSheet, Text, View } from "react-native";
import { colors, radius } from "@/theme";
import { useI18n } from "@/i18n/LocalizationContext";

export function Avatar({ name, color = colors.coralSoft, size = 58 }: { name: string; color?: string; size?: number }) {
  const { t } = useI18n();
  return (
    <View
      accessibilityLabel={t("avatar.fictional", { name })}
      style={[styles.avatar, { width: size, height: size, borderRadius: size / 2, backgroundColor: color }]}
    >
      <Text style={[styles.initial, { fontSize: size * 0.34 }]}>{name.charAt(0)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: { alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: colors.white },
  initial: { color: colors.ink, fontWeight: "800" },
  hidden: { borderRadius: radius.pill }
});
