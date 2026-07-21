import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Avatar } from "@/components/Avatar";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Screen } from "@/components/Screen";
import { colors, radius, spacing } from "@/theme";
import { useDemo } from "@/context/DemoContext";
import { useI18n } from "@/i18n/LocalizationContext";
import { getDemoProfiles, getProfilesForMatch } from "@humanlink/shared";

export default function ConfirmedScreen() {
  const router = useRouter();
  const { match } = useDemo();
  const { locale, t } = useI18n();
  const { first, second } = getProfilesForMatch(match, getDemoProfiles(locale));
  return (
    <Screen activeNav="matches">
      <View style={styles.hero}>
        <View style={styles.check}><Text style={styles.checkText}>✓</Text></View>
        <Text style={styles.eyebrow}>{t("confirmed.eyebrow")}</Text>
        <Text accessibilityRole="header" style={styles.title}>{t("confirmed.title")}</Text>
        <Text style={styles.subtitle}>{t("confirmed.subtitle")}</Text>
      </View>

      <Card style={styles.meetingCard}>
        <View style={styles.people}>
          <Avatar name={first.displayName} size={68} />
          <View style={styles.heart}><Text style={styles.heartText}>♥</Text></View>
          <Avatar name={second.displayName} size={68} color={colors.amberSoft} />
        </View>
        <Text style={styles.meetingTitle}>{t("confirmed.time")}</Text>
        <Text style={styles.place}>{match.suggestedPublicPlace}</Text>
        <View style={styles.divider} />
        <View style={styles.reminder}><Text style={styles.reminderIcon}>⌖</Text><Text style={styles.reminderText}>{t("confirmed.location")}</Text></View>
      </Card>

      <Card tone="mint" style={styles.impactCard}>
        <Text style={styles.plus}>+{t("units.hours", { count: 2 })}</Text>
        <Text style={styles.impactTitle}>{t("confirmed.humanTime")}</Text>
        <Text style={styles.impactBody}>{t("confirmed.impact")}</Text>
      </Card>

      <Button label={t("confirmed.viewPulse")} onPress={() => router.replace("/pulse")} />
      <Button label={t("confirmed.home")} variant="quiet" onPress={() => router.replace("/home")} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: "center", gap: spacing.sm, paddingTop: spacing.md },
  check: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center", marginBottom: spacing.sm },
  checkText: { color: colors.white, fontSize: 30, fontWeight: "800" },
  eyebrow: { color: colors.coral, fontSize: 12, letterSpacing: 1.2, fontWeight: "800" },
  title: { color: colors.ink, fontSize: 30, lineHeight: 36, fontWeight: "800", textAlign: "center" },
  subtitle: { color: colors.muted, fontSize: 15, lineHeight: 22, textAlign: "center" },
  meetingCard: { gap: spacing.sm, alignItems: "center", marginTop: spacing.md },
  people: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  heart: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.coralSoft, alignItems: "center", justifyContent: "center" },
  heartText: { color: colors.coral, fontSize: 20 },
  meetingTitle: { color: colors.ink, fontSize: 21, fontWeight: "800", marginTop: spacing.sm },
  place: { color: colors.muted, fontSize: 14 },
  divider: { height: 1, backgroundColor: colors.border, alignSelf: "stretch", marginVertical: spacing.sm },
  reminder: { flexDirection: "row", gap: spacing.sm, alignItems: "center", backgroundColor: colors.cream, borderRadius: radius.md, padding: spacing.md, alignSelf: "stretch" },
  reminderIcon: { color: colors.primary, fontSize: 20 },
  reminderText: { color: colors.muted, flex: 1, fontSize: 12, lineHeight: 18 },
  impactCard: { alignItems: "center", gap: spacing.xs, paddingVertical: spacing.xl },
  plus: { color: colors.primary, fontSize: 46, lineHeight: 52, fontWeight: "800" },
  impactTitle: { color: colors.ink, fontSize: 19, lineHeight: 24, fontWeight: "800" },
  impactBody: { color: colors.muted, fontSize: 13, lineHeight: 19, textAlign: "center", maxWidth: 350 }
});
