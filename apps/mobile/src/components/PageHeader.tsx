import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { colors, radius, spacing } from "@/theme";
import { useI18n } from "@/i18n/LocalizationContext";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  back = false
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  back?: boolean;
}) {
  const router = useRouter();
  const { t } = useI18n();
  return (
    <View style={styles.wrapper}>
      <View style={styles.topRow}>
        {back ? (
          <Pressable accessibilityRole="button" accessibilityLabel={t("common.back")} onPress={() => router.back()} style={styles.back}>
            <Text style={styles.backText}>‹</Text>
          </Pressable>
        ) : null}
        <Text style={styles.eyebrow}>{eyebrow.toUpperCase()}</Text>
      </View>
      <Text accessibilityRole="header" style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.xs, marginBottom: spacing.sm },
  topRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  back: {
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border
  },
  backText: { color: colors.ink, fontSize: 30, lineHeight: 31, marginTop: -3 },
  eyebrow: { color: colors.coral, fontSize: 12, lineHeight: 16, fontWeight: "800", letterSpacing: 1.2 },
  title: { color: colors.ink, fontSize: 31, lineHeight: 37, fontWeight: "800", letterSpacing: -0.6 },
  subtitle: { color: colors.muted, fontSize: 16, lineHeight: 24, maxWidth: 480 }
});
