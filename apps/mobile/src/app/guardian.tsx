import { getSampleConflictMessage } from "@humanlink/shared";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Screen } from "@/components/Screen";
import { useDemo } from "@/context/DemoContext";
import { colors, radius, spacing } from "@/theme";
import { useI18n } from "@/i18n/LocalizationContext";

export default function GuardianScreen() {
  const router = useRouter();
  const { analyze } = useDemo();
  const { locale, t } = useI18n();
  const [message, setMessage] = useState(() => getSampleConflictMessage(locale));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setMessage(getSampleConflictMessage(locale));
    setError("");
  }, [locale]);

  async function handleAnalyze() {
    if (message.trim().length < 3) {
      setError(t("guardian.error"));
      return;
    }
    setError("");
    setLoading(true);
    try {
      await analyze(message);
      router.push("/guardian-result");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen activeNav="guardian">
      <PageHeader
        eyebrow={t("guardian.eyebrow")}
        title={t("guardian.title")}
        subtitle={t("guardian.subtitle")}
      />

      <Card>
        <View style={styles.inputHeader}>
          <Text style={styles.label}>{t("guardian.inputLabel")}</Text>
          <Text style={styles.counter}>{message.length}/3000</Text>
        </View>
        <TextInput
          accessibilityLabel={t("guardian.inputAccessibility")}
          multiline
          maxLength={3000}
          value={message}
          onChangeText={setMessage}
          placeholder={t("guardian.placeholder")}
          placeholderTextColor="#8A9B95"
          textAlignVertical="top"
          style={styles.input}
        />
        {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
        <Button label={t("guardian.analyze")} loading={loading} onPress={handleAnalyze} />
      </Card>

      <Card tone="mint" style={styles.infoCard}>
        <Text style={styles.infoIcon}>✦</Text>
        <View style={styles.infoCopy}>
          <Text style={styles.infoTitle}>{t("guardian.controlTitle")}</Text>
          <Text style={styles.infoText}>{t("guardian.controlBody")}</Text>
        </View>
      </Card>

      <Button label={t("guardian.reload")} variant="quiet" onPress={() => setMessage(getSampleConflictMessage(locale))} />

      <Text style={styles.privacy}>{t("guardian.privacy")}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  inputHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: spacing.sm },
  label: { color: colors.ink, fontSize: 15, lineHeight: 20, fontWeight: "700" },
  counter: { color: colors.muted, fontSize: 12, lineHeight: 18 },
  input: { minHeight: 180, color: colors.ink, fontSize: 17, lineHeight: 26, borderRadius: radius.md, backgroundColor: colors.cream, borderWidth: 1, borderColor: colors.border, padding: spacing.md, marginBottom: spacing.md },
  error: { color: colors.danger, fontSize: 13, lineHeight: 18, marginBottom: spacing.sm },
  infoCard: { flexDirection: "row", gap: spacing.md, alignItems: "flex-start" },
  infoIcon: { color: colors.primary, fontSize: 25, fontWeight: "800" },
  infoCopy: { flex: 1, gap: 4 },
  infoTitle: { color: colors.ink, fontSize: 15, lineHeight: 20, fontWeight: "800" },
  infoText: { color: colors.muted, fontSize: 13, lineHeight: 19 },
  privacy: { color: colors.muted, fontSize: 12, lineHeight: 18, textAlign: "center", paddingHorizontal: spacing.lg }
});
