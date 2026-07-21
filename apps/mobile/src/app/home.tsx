import { getDemoProfiles, getProfilesForMatch, summarizeImpact } from "@humanlink/shared";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Avatar } from "@/components/Avatar";
import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { Screen } from "@/components/Screen";
import { useDemo } from "@/context/DemoContext";
import { colors, radius, spacing } from "@/theme";
import { useI18n } from "@/i18n/LocalizationContext";

export default function HomeScreen() {
  const router = useRouter();
  const { impactEvents, match } = useDemo();
  const { locale, t } = useI18n();
  const impact = summarizeImpact(impactEvents);
  const { first, second } = getProfilesForMatch(match, getDemoProfiles(locale));

  return (
    <Screen activeNav="home">
      <View style={styles.topRow}>
        <View>
          <Text style={styles.hello}>{t("home.hello")}</Text>
          <Text style={styles.subtitle}>{t("home.subtitle")}</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel={t("home.openProfile")} onPress={() => router.push("/profile")} style={styles.profile}>
          <Text style={styles.profileText}>JL</Text>
        </Pressable>
      </View>

      <Pressable accessibilityRole="button" onPress={() => router.push("/pulse")}>
        <Card tone="mint" style={styles.pulseCard}>
          <View style={styles.pulseTop}>
            <Badge label={t("home.pulseBadge")} />
            <View style={styles.liveDot} />
          </View>
          <Text style={styles.pulseValue}>{t("units.hours", { count: impact.humanHoursCreated.toLocaleString(locale) })}</Text>
          <Text style={styles.pulseLabel}>{t("home.humanTime")}</Text>
          {match.status === "accepted" ? <Text style={styles.added}>{t("home.meetingAdded")}</Text> : null}
        </Card>
      </Pressable>

      <Text style={styles.sectionTitle}>{t("home.forYou")}</Text>

      <Pressable accessibilityRole="button" onPress={() => router.push("/matches/marie-adam")}>
        <Card style={styles.matchCard}>
          <View style={styles.cardHeader}>
            <Badge label={t(match.status === "accepted" ? "home.meetingConfirmed" : "home.newProposal")} tone={match.status === "accepted" ? "mint" : "coral"} />
            <Text style={styles.arrow}>›</Text>
          </View>
          <View style={styles.peopleRow}>
            <View style={styles.avatarPair}>
              <Avatar name={first.displayName} />
              <View style={styles.overlap}><Avatar name={second.displayName} color={colors.amberSoft} /></View>
            </View>
            <View style={styles.peopleCopy}>
              <Text style={styles.cardTitle}>{first.displayName} & {second.displayName}</Text>
              <Text style={styles.distance}>{t("home.distance")}</Text>
            </View>
          </View>
          <Text style={styles.cardBody}>{t("home.exchange")}</Text>
        </Card>
      </Pressable>

      <View style={styles.actionGrid}>
        <Pressable accessibilityRole="button" onPress={() => router.push("/guardian")} style={[styles.action, styles.guardian]}>
          <Text style={styles.actionIcon}>♡</Text>
          <Text style={styles.actionTitle}>{t("home.calmTitle")}</Text>
          <Text style={styles.actionBody}>{t("home.calmBody")}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => router.push("/matches")} style={[styles.action, styles.connector]}>
          <Text style={styles.actionIcon}>↔</Text>
          <Text style={styles.actionTitle}>{t("home.connectTitle")}</Text>
          <Text style={styles.actionBody}>{t("home.connectBody")}</Text>
        </Pressable>
      </View>

      <Text style={styles.philosophy}>{t("home.philosophy")}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: spacing.md, marginBottom: spacing.sm },
  hello: { color: colors.ink, fontSize: 28, lineHeight: 34, fontWeight: "800" },
  subtitle: { color: colors.muted, fontSize: 14, lineHeight: 20, marginTop: 2, maxWidth: 300 },
  profile: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.coralSoft, alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: colors.white },
  profileText: { color: colors.ink, fontWeight: "800" },
  pulseCard: { gap: spacing.xs },
  pulseTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  liveDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.success },
  pulseValue: { color: colors.ink, fontSize: 42, lineHeight: 48, fontWeight: "800", marginTop: spacing.sm },
  pulseLabel: { color: colors.muted, fontSize: 15, lineHeight: 21 },
  added: { color: colors.success, fontSize: 13, lineHeight: 18, fontWeight: "700", marginTop: spacing.sm },
  sectionTitle: { color: colors.ink, fontSize: 20, lineHeight: 26, fontWeight: "800", marginTop: spacing.sm },
  matchCard: { gap: spacing.md },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  arrow: { color: colors.primary, fontSize: 32, lineHeight: 32 },
  peopleRow: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  avatarPair: { flexDirection: "row", minWidth: 102 },
  overlap: { marginLeft: -18 },
  peopleCopy: { flex: 1, gap: 2 },
  cardTitle: { color: colors.ink, fontSize: 20, lineHeight: 25, fontWeight: "800" },
  distance: { color: colors.muted, fontSize: 12, lineHeight: 17 },
  cardBody: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  actionGrid: { flexDirection: "row", gap: spacing.sm },
  action: { flex: 1, minHeight: 180, borderRadius: radius.lg, padding: spacing.md, justifyContent: "flex-end", gap: spacing.xs },
  guardian: { backgroundColor: colors.coralSoft },
  connector: { backgroundColor: colors.amberSoft },
  actionIcon: { color: colors.primary, fontSize: 30, fontWeight: "800", marginBottom: "auto" },
  actionTitle: { color: colors.ink, fontSize: 16, lineHeight: 21, fontWeight: "800" },
  actionBody: { color: colors.muted, fontSize: 12, lineHeight: 17 },
  philosophy: { color: colors.muted, fontSize: 12, lineHeight: 18, textAlign: "center", paddingHorizontal: spacing.lg, marginTop: spacing.sm }
});
