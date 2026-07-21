import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Avatar } from "@/components/Avatar";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Screen } from "@/components/Screen";
import { ToggleRow } from "@/components/ToggleRow";
import { LanguageSelector } from "@/components/LanguageSelector";
import { useDemo } from "@/context/DemoContext";
import { colors, spacing } from "@/theme";
import { useI18n } from "@/i18n/LocalizationContext";

export default function ProfileScreen() {
  const router = useRouter();
  const { preferences, setPreference: setSafetyPreference, resetDemo } = useDemo();
  const { t } = useI18n();

  function handleReset() {
    resetDemo();
    router.replace("/home");
  }

  return (
    <Screen>
      <PageHeader back eyebrow={t("profile.eyebrow")} title={t("profile.title")} subtitle={t("profile.subtitle")} />

      <Card style={styles.profileCard}>
        <Avatar name="Jeanne" size={70} />
        <View style={styles.profileCopy}>
          <Text style={styles.name}>Jeanne L.</Text>
          <Text style={styles.meta}>{t("profile.location")}</Text>
          <Text style={styles.meta}>{t("profile.languages")}</Text>
        </View>
      </Card>

      <Card tone="lavender">
        <Text style={styles.sectionTitle}>{t("language.title")}</Text>
        <Text style={styles.detail}>{t("language.subtitle")}</Text>
        <LanguageSelector />
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>{t("profile.safety")}</Text>
        <ToggleRow label={t("profile.publicOnly")} description={t("profile.publicDesc")} value={preferences.publicPlace} onValueChange={(value) => setSafetyPreference("publicPlace", value)} />
        <ToggleRow label={t("profile.approximate")} description={t("profile.approximateDesc")} value={preferences.approximateLocationOnly} onValueChange={(value) => setSafetyPreference("approximateLocationOnly", value)} />
        <ToggleRow label={t("profile.notify")} description={t("profile.notifyDesc")} value={preferences.notifyTrustedPerson} onValueChange={(value) => setSafetyPreference("notifyTrustedPerson", value)} />
        <ToggleRow label={t("profile.pseudonym")} description={t("profile.pseudonymDesc")} value={preferences.usePseudonym} onValueChange={(value) => setSafetyPreference("usePseudonym", value)} />
      </Card>

      <Card tone="mint">
        <Text style={styles.sectionTitle}>{t("profile.data")}</Text>
        <Text style={styles.body}>{t("profile.download")}</Text>
        <Text style={styles.body}>{t("profile.delete")}</Text>
        <Text style={styles.body}>{t("profile.blocked")}</Text>
        <Text style={styles.detail}>{t("profile.training")}</Text>
      </Card>

      <Button label={t("profile.reset")} variant="secondary" onPress={handleReset} />
      <Button label={t("profile.signOut")} variant="quiet" onPress={() => router.replace("/")} />
      <Text style={styles.version}>{t("profile.version")}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileCard: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  profileCopy: { flex: 1, gap: 3 },
  name: { color: colors.ink, fontSize: 21, lineHeight: 26, fontWeight: "800" },
  meta: { color: colors.muted, fontSize: 12, lineHeight: 17 },
  sectionTitle: { color: colors.ink, fontSize: 17, lineHeight: 22, fontWeight: "800", marginBottom: spacing.xs },
  body: { color: colors.primary, fontSize: 14, lineHeight: 20, fontWeight: "700", paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.border },
  detail: { color: colors.muted, fontSize: 12, lineHeight: 18, marginTop: spacing.md },
  version: { color: colors.muted, fontSize: 11, textAlign: "center" }
});
