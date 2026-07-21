import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Screen } from "@/components/Screen";
import { useDemo } from "@/context/DemoContext";
import { colors, radius, spacing } from "@/theme";
import { useI18n } from "@/i18n/LocalizationContext";

export default function GuardianResultScreen() {
  const router = useRouter();
  const { analysis, analysisSource, originalMessage } = useDemo();
  const { t } = useI18n();

  if (!analysis) {
    return (
      <Screen activeNav="guardian">
        <PageHeader eyebrow={t("guardian.eyebrow")} title={t("result.noAnalysis")} />
        <Button label={t("result.analyze")} onPress={() => router.replace("/guardian")} />
      </Screen>
    );
  }

  const tensionLabel = t(analysis.tensionLevel >= 70 ? "result.high" : analysis.tensionLevel >= 40 ? "result.moderate" : "result.low");
  const sourceLabel = t(analysisSource === "openai" ? "result.openai" : "result.demo");

  return (
    <Screen activeNav="guardian">
      <PageHeader back eyebrow={t("result.eyebrow")} title={t("result.title")} subtitle={t("result.subtitle")} />

      <Card tone="amber" style={styles.analysisCard}>
        <View style={styles.rowBetween}>
          <Badge label={sourceLabel} tone="amber" />
          <Text style={styles.score}>{analysis.tensionLevel}/100</Text>
        </View>
        <Text style={styles.smallLabel}>{t("result.tension", { level: tensionLabel })}</Text>
        <View style={styles.track}><View style={[styles.fill, { width: `${analysis.tensionLevel}%` }]} /></View>
        <View style={styles.tags}>{analysis.detectedTone.map((tone) => <Badge key={tone} label={tone} tone="coral" />)}</View>
      </Card>

      <Card>
        <Text style={styles.sectionEyebrow}>{t("result.intent")}</Text>
        <Text style={styles.intent}>{analysis.inferredIntent}</Text>
      </Card>

      <Card tone="coral">
        <Text style={styles.sectionEyebrow}>{t("result.risk")}</Text>
        {analysis.possibleMisunderstandings.map((item) => (
          <View key={item} style={styles.bulletRow}><Text style={styles.bullet}>•</Text><Text style={styles.body}>{item}</Text></View>
        ))}
      </Card>

      <Text style={styles.heading}>{t("result.ways")}</Text>
      {analysis.suggestedMessages.map((suggestion, index) => (
        <Pressable accessibilityRole="button" accessibilityLabel={t("result.choose", { label: suggestion.label })} key={suggestion.label}>
          <Card style={styles.suggestion}>
            <View style={styles.suggestionTop}>
              <View style={styles.number}><Text style={styles.numberText}>{index + 1}</Text></View>
              <Text style={styles.suggestionLabel}>{suggestion.label}</Text>
              <Text style={styles.copyIcon}>⧉</Text>
            </View>
            <Text style={styles.suggestionText}>“{suggestion.text}”</Text>
          </Card>
        </Pressable>
      ))}

      <Card tone="lavender">
        <Text style={styles.sectionEyebrow}>{t("result.original")}</Text>
        <Text style={styles.original}>“{originalMessage}”</Text>
      </Card>

      <Button label={t("result.another")} variant="secondary" onPress={() => router.replace("/guardian")} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  analysisCard: { gap: spacing.sm },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  score: { color: colors.ink, fontSize: 20, fontWeight: "800" },
  smallLabel: { color: colors.muted, fontSize: 13, lineHeight: 18, fontWeight: "700" },
  track: { height: 10, backgroundColor: colors.white, borderRadius: radius.pill, overflow: "hidden" },
  fill: { height: "100%", backgroundColor: colors.coral, borderRadius: radius.pill },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  sectionEyebrow: { color: colors.primary, fontSize: 11, lineHeight: 15, fontWeight: "800", letterSpacing: 1 },
  intent: { color: colors.ink, fontSize: 17, lineHeight: 25, marginTop: spacing.sm, fontWeight: "600" },
  bulletRow: { flexDirection: "row", gap: spacing.sm, marginTop: spacing.sm },
  bullet: { color: colors.coral, fontSize: 20, lineHeight: 21 },
  body: { flex: 1, color: colors.muted, fontSize: 14, lineHeight: 21 },
  heading: { color: colors.ink, fontSize: 21, lineHeight: 27, fontWeight: "800", marginTop: spacing.sm },
  suggestion: { gap: spacing.md },
  suggestionTop: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  number: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.mint, alignItems: "center", justifyContent: "center" },
  numberText: { color: colors.primary, fontWeight: "800" },
  suggestionLabel: { color: colors.ink, fontSize: 14, lineHeight: 19, fontWeight: "800", flex: 1 },
  copyIcon: { color: colors.muted, fontSize: 18 },
  suggestionText: { color: colors.ink, fontSize: 16, lineHeight: 25 },
  original: { color: colors.muted, fontSize: 14, lineHeight: 22, marginTop: spacing.sm, fontStyle: "italic" }
});
