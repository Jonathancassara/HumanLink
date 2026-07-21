import { getDemoProfiles, getProfilesForMatch } from "@humanlink/shared";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Avatar } from "@/components/Avatar";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Screen } from "@/components/Screen";
import { useDemo } from "@/context/DemoContext";
import { colors, spacing } from "@/theme";
import { useI18n } from "@/i18n/LocalizationContext";

export default function MatchDetailScreen() {
  const router = useRouter();
  const { match, acceptMatch, declineMatch } = useDemo();
  const { locale, t } = useI18n();
  const { first, second } = getProfilesForMatch(match, getDemoProfiles(locale));

  function confirm() {
    acceptMatch();
    router.push("/matches/confirmed");
  }

  return (
    <Screen activeNav="matches">
      <PageHeader back eyebrow={t("detail.eyebrow")} title={t("detail.title")} subtitle={t("detail.subtitle")} />

      <View style={styles.profileGrid}>
        <Card tone="coral" style={styles.profileCard}>
          <Avatar name={first.displayName} />
          <Text style={styles.name}>{first.displayName}</Text>
          <Text style={styles.meta}>{first.ageRange} · {first.approximateLocation.district}</Text>
          <Text style={styles.miniTitle}>{t("detail.lookingFor")}</Text>
          <Text style={styles.need}>{first.helpRequested[0]}</Text>
          <Text style={styles.miniTitle}>{t("detail.canOffer")}</Text>
          <Text style={styles.need}>{first.skillsOffered[0]}</Text>
        </Card>
        <Card tone="amber" style={styles.profileCard}>
          <Avatar name={second.displayName} color={colors.amberSoft} />
          <Text style={styles.name}>{second.displayName}</Text>
          <Text style={styles.meta}>{second.ageRange} · {second.approximateLocation.district}</Text>
          <Text style={styles.miniTitle}>{t("detail.lookingFor")}</Text>
          <Text style={styles.need}>{second.helpRequested[0]}</Text>
          <Text style={styles.miniTitle}>{t("detail.canOffer")}</Text>
          <Text style={styles.need}>{second.skillsOffered[0]}</Text>
        </Card>
      </View>

      <Card tone="mint" style={styles.aiCard}>
        <View style={styles.aiHeader}><Text style={styles.spark}>✦</Text><Text style={styles.aiTitle}>{t("detail.why")}</Text></View>
        <Text style={styles.explanation}>{match.explanation}</Text>
        <View style={styles.tagRow}>{match.commonInterests.map((interest) => <Badge key={interest} label={interest} />)}</View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>{t("detail.setting")}</Text>
        <View style={styles.detailRow}><Text style={styles.detailIcon}>⌖</Text><View style={styles.detailCopy}><Text style={styles.detailLabel}>{t("detail.publicPlace")}</Text><Text style={styles.detailValue}>{match.suggestedPublicPlace}</Text></View></View>
        <View style={styles.detailRow}><Text style={styles.detailIcon}>◷</Text><View style={styles.detailCopy}><Text style={styles.detailLabel}>{t("detail.sharedAvailability")}</Text><Text style={styles.detailValue}>{t("detail.availabilityValue")}</Text></View></View>
        <View style={styles.detailRow}><Text style={styles.detailIcon}>◎</Text><View style={styles.detailCopy}><Text style={styles.detailLabel}>{t("detail.location")}</Text><Text style={styles.detailValue}>{t("detail.locationValue")}</Text></View></View>
      </Card>

      <Card tone="lavender">
        <Text style={styles.consentTitle}>{t("detail.consentTitle")}</Text>
        <Text style={styles.consentText}>{t("detail.consentBody")}</Text>
      </Card>

      {match.status === "accepted" ? (
        <Button label={t("detail.viewConfirmed")} onPress={() => router.push("/matches/confirmed")} />
      ) : (
        <Button label={t("detail.simulate")} onPress={confirm} />
      )}
      <Button label={t("detail.decline")} variant="quiet" onPress={() => { declineMatch(); router.replace("/matches"); }} />
      <View style={styles.reportRow}><Text style={styles.report}>{t("detail.block")}</Text><Text style={styles.dot}>•</Text><Text style={styles.report}>{t("detail.report")}</Text></View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileGrid: { flexDirection: "row", gap: spacing.sm },
  profileCard: { flex: 1, padding: spacing.md, gap: 4, alignItems: "center" },
  name: { color: colors.ink, fontSize: 18, fontWeight: "800", marginTop: spacing.xs },
  meta: { color: colors.muted, fontSize: 10, textAlign: "center", marginBottom: spacing.sm },
  miniTitle: { color: colors.primary, fontSize: 9, letterSpacing: 0.8, fontWeight: "800", marginTop: spacing.xs, textTransform: "uppercase" },
  need: { color: colors.ink, fontSize: 12, lineHeight: 17, textAlign: "center" },
  aiCard: { gap: spacing.md },
  aiHeader: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  spark: { color: colors.coral, fontSize: 22 },
  aiTitle: { color: colors.ink, fontSize: 17, fontWeight: "800" },
  explanation: { color: colors.ink, fontSize: 16, lineHeight: 25 },
  tagRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  sectionTitle: { color: colors.ink, fontSize: 17, lineHeight: 22, fontWeight: "800", marginBottom: spacing.sm },
  detailRow: { flexDirection: "row", gap: spacing.md, paddingVertical: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border },
  detailIcon: { color: colors.coral, fontSize: 22, width: 25 },
  detailCopy: { flex: 1, gap: 2 },
  detailLabel: { color: colors.ink, fontSize: 13, fontWeight: "700" },
  detailValue: { color: colors.muted, fontSize: 12, lineHeight: 18 },
  consentTitle: { color: colors.ink, fontSize: 15, fontWeight: "800", marginBottom: spacing.xs },
  consentText: { color: colors.muted, fontSize: 13, lineHeight: 19 },
  reportRow: { flexDirection: "row", justifyContent: "center", gap: spacing.sm, marginTop: spacing.sm },
  report: { color: colors.muted, fontSize: 12, textDecorationLine: "underline" },
  dot: { color: colors.muted, fontSize: 12 }
});
