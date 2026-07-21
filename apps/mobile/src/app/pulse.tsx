import { summarizeImpact } from "@humanlink/shared";
import { useEffect, useRef } from "react";
import { Animated, Platform, StyleSheet, Text, View } from "react-native";
import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { MetricTile } from "@/components/MetricTile";
import { PageHeader } from "@/components/PageHeader";
import { Screen } from "@/components/Screen";
import { useDemo } from "@/context/DemoContext";
import { colors, spacing } from "@/theme";
import { useI18n } from "@/i18n/LocalizationContext";

export default function PulseScreen() {
  const { impactEvents, match } = useDemo();
  const { locale, t } = useI18n();
  const impact = summarizeImpact(impactEvents);
  const pulse = useRef(new Animated.Value(0.96)).current;

  useEffect(() => {
    Animated.spring(pulse, {
      toValue: 1,
      useNativeDriver: Platform.OS !== "web",
      friction: 5
    }).start();
  }, [pulse, impact.humanMinutesCreated]);

  return (
    <Screen activeNav="pulse">
      <PageHeader eyebrow={t("pulse.eyebrow")} title={t("pulse.title")} subtitle={t("pulse.subtitle")} />

      <Animated.View style={{ transform: [{ scale: pulse }] }}>
        <Card tone="mint" style={styles.hero}>
          <View style={styles.liveRow}><Badge label={t("pulse.live")} /><View style={styles.liveDot} /></View>
          <Text style={styles.value}>{t("units.hours", { count: impact.humanHoursCreated.toLocaleString(locale) })}</Text>
          <Text style={styles.label}>{t("pulse.humanTime")}</Text>
          <Text style={styles.description}>{t("pulse.description")}</Text>
          {match.status === "accepted" ? (
            <View style={styles.toast}><Text style={styles.toastIcon}>↗</Text><Text style={styles.toastText}><Text style={styles.toastStrong}>{t("pulse.added")}</Text>{"\n"}{t("pulse.meeting")}</Text></View>
          ) : null}
        </Card>
      </Animated.View>

      <Text style={styles.section}>{t("pulse.collective")}</Text>
      <View style={styles.grid}>
        <MetricTile value={impact.conversationsImproved.toLocaleString(locale)} label={t("pulse.improved")} tone="coral" />
        <MetricTile value={impact.meetingsCreated.toLocaleString(locale)} label={t("pulse.meetings")} tone="amber" />
        <MetricTile value={t("units.hours", { count: impact.volunteeringHours.toLocaleString(locale) })} label={t("pulse.volunteering")} tone="lavender" />
        <MetricTile value={impact.conflictsAvoided.toLocaleString(locale)} label={t("pulse.conflicts")} tone="mint" />
      </View>

      <Card>
        <Text style={styles.quote}>{t("pulse.quote")}</Text>
        <Text style={styles.quoteBy}>{t("pulse.quoteBy")}</Text>
      </Card>

      <Text style={styles.note}>{t("pulse.note")}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { gap: spacing.xs, padding: spacing.lg },
  liveRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  liveDot: { width: 11, height: 11, borderRadius: 6, backgroundColor: colors.success },
  value: { color: colors.ink, fontSize: 55, lineHeight: 63, fontWeight: "800", marginTop: spacing.lg, letterSpacing: -1.5 },
  label: { color: colors.ink, fontSize: 19, lineHeight: 24, fontWeight: "800" },
  description: { color: colors.muted, fontSize: 14, lineHeight: 21, marginTop: spacing.sm },
  toast: { marginTop: spacing.lg, backgroundColor: colors.white, padding: spacing.md, borderRadius: 16, flexDirection: "row", gap: spacing.md, alignItems: "center" },
  toastIcon: { color: colors.success, fontSize: 25, fontWeight: "800" },
  toastText: { color: colors.muted, fontSize: 12, lineHeight: 18, flex: 1 },
  toastStrong: { color: colors.success, fontWeight: "800" },
  section: { color: colors.ink, fontSize: 20, lineHeight: 26, fontWeight: "800", marginTop: spacing.sm },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", gap: spacing.sm },
  quote: { color: colors.ink, fontSize: 17, lineHeight: 26, fontWeight: "600", fontStyle: "italic" },
  quoteBy: { color: colors.muted, fontSize: 12, marginTop: spacing.md },
  note: { color: colors.muted, fontSize: 11, lineHeight: 17, textAlign: "center", paddingHorizontal: spacing.md }
});
