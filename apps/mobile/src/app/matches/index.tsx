import { getDemoProfiles, getProfilesForMatch } from "@humanlink/shared";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Avatar } from "@/components/Avatar";
import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Screen } from "@/components/Screen";
import { useDemo } from "@/context/DemoContext";
import { colors, spacing } from "@/theme";
import { useI18n } from "@/i18n/LocalizationContext";

export default function MatchesScreen() {
  const router = useRouter();
  const { match } = useDemo();
  const { locale, t } = useI18n();
  const { first, second } = getProfilesForMatch(match, getDemoProfiles(locale));

  return (
    <Screen activeNav="matches">
      <PageHeader eyebrow={t("matches.eyebrow")} title={t("matches.title")} subtitle={t("matches.subtitle")} />

      <Pressable accessibilityRole="button" onPress={() => router.push("/matches/marie-adam")}>
        <Card style={styles.card}>
          <View style={styles.topRow}>
            <Badge label={t(match.status === "accepted" ? "matches.confirmed" : "matches.proposal")} tone={match.status === "accepted" ? "mint" : "coral"} />
            <Text style={styles.arrow}>›</Text>
          </View>
          <View style={styles.people}>
            <View style={styles.person}>
              <Avatar name={first.displayName} size={66} />
              <Text style={styles.name}>{first.displayName}</Text>
              <Text style={styles.age}>{first.ageRange}</Text>
            </View>
            <View style={styles.bridge}>
              <Text style={styles.bridgeIcon}>↔</Text>
              <Text style={styles.distance}>{t("matches.distance")}</Text>
            </View>
            <View style={styles.person}>
              <Avatar name={second.displayName} size={66} color={colors.amberSoft} />
              <Text style={styles.name}>{second.displayName}</Text>
              <Text style={styles.age}>{second.ageRange}</Text>
            </View>
          </View>
          <View style={styles.needBox}>
            <Text style={styles.needText}>“{t("matches.exchange")}”</Text>
            <Text style={styles.availability}>{t("matches.availability")}</Text>
          </View>
          <Text style={styles.explanation}>{match.explanation}</Text>
        </Card>
      </Pressable>

      <Card tone="mint" style={styles.safety}>
        <Text style={styles.shield}>✓</Text>
        <View style={styles.safetyCopy}>
          <Text style={styles.safetyTitle}>{t("matches.safetyTitle")}</Text>
          <Text style={styles.safetyText}>{t("matches.safetyBody")}</Text>
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.lg },
  topRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  arrow: { color: colors.primary, fontSize: 32 },
  people: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  person: { alignItems: "center", gap: 2, flex: 1 },
  name: { color: colors.ink, fontSize: 17, fontWeight: "800", marginTop: spacing.xs },
  age: { color: colors.muted, fontSize: 11 },
  bridge: { alignItems: "center", gap: 3 },
  bridgeIcon: { color: colors.coral, fontSize: 28, fontWeight: "800" },
  distance: { color: colors.muted, fontSize: 10 },
  needBox: { backgroundColor: colors.cream, padding: spacing.md, borderRadius: 16, alignItems: "center", gap: 4 },
  needText: { color: colors.ink, fontSize: 16, fontWeight: "800" },
  availability: { color: colors.muted, fontSize: 12 },
  explanation: { color: colors.muted, fontSize: 14, lineHeight: 22 },
  safety: { flexDirection: "row", gap: spacing.md },
  shield: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.white, color: colors.primary, textAlign: "center", lineHeight: 36, fontSize: 18, fontWeight: "800" },
  safetyCopy: { flex: 1, gap: 4 },
  safetyTitle: { color: colors.ink, fontSize: 15, fontWeight: "800" },
  safetyText: { color: colors.muted, fontSize: 13, lineHeight: 19 }
});
