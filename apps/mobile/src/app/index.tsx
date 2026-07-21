import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "@/components/Button";
import { Screen } from "@/components/Screen";
import { colors, radius, spacing } from "@/theme";
import { useI18n } from "@/i18n/LocalizationContext";

export default function IntroScreen() {
  const router = useRouter();
  const { t } = useI18n();
  return (
    <Screen>
      <View style={styles.brandRow}>
        <View style={styles.mark}><Text style={styles.markText}>H</Text></View>
        <Text style={styles.brand}>HumanLink</Text>
      </View>

      <View style={styles.illustration} accessibilityLabel={t("intro.illustration")}>
        <View style={[styles.person, styles.personLeft]}><Text style={styles.personText}>M</Text></View>
        <View style={styles.linkLine} />
        <View style={styles.heart}><Text style={styles.heartText}>♥</Text></View>
        <View style={[styles.person, styles.personRight]}><Text style={styles.personText}>A</Text></View>
        <View style={styles.sun} />
        <View style={styles.leaf} />
      </View>

      <View style={styles.copy}>
        <Text style={styles.eyebrow}>{t("intro.eyebrow")}</Text>
        <Text style={styles.title}>{t("intro.title")}</Text>
        <Text style={styles.subtitle}>{t("intro.subtitle")}</Text>
      </View>

      <View style={styles.footer}>
        <Button label={t("intro.cta")} onPress={() => router.replace("/home")} />
        <Text style={styles.promise}>{t("intro.promise")}</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  brandRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  mark: { width: 40, height: 40, borderRadius: 14, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" },
  markText: { color: colors.white, fontSize: 19, fontWeight: "800" },
  brand: { color: colors.ink, fontSize: 19, fontWeight: "800" },
  illustration: { minHeight: 255, marginVertical: spacing.md, alignItems: "center", justifyContent: "center", position: "relative", backgroundColor: colors.mint, borderRadius: radius.lg, overflow: "hidden" },
  person: { position: "absolute", width: 80, height: 80, borderRadius: 40, alignItems: "center", justifyContent: "center", borderWidth: 5, borderColor: colors.white, zIndex: 3 },
  personLeft: { left: "16%", top: 82, backgroundColor: colors.coralSoft },
  personRight: { right: "16%", top: 82, backgroundColor: colors.amberSoft },
  personText: { color: colors.ink, fontSize: 28, fontWeight: "800" },
  linkLine: { position: "absolute", width: "44%", height: 5, backgroundColor: colors.primary, opacity: 0.35 },
  heart: { width: 54, height: 54, borderRadius: 27, backgroundColor: colors.white, alignItems: "center", justifyContent: "center", zIndex: 4 },
  heartText: { color: colors.coral, fontSize: 25 },
  sun: { position: "absolute", width: 54, height: 54, borderRadius: 27, right: 28, top: 25, backgroundColor: colors.amber, opacity: 0.72 },
  leaf: { position: "absolute", width: 42, height: 72, borderTopLeftRadius: 40, borderBottomRightRadius: 40, left: 26, bottom: -12, backgroundColor: colors.primary, opacity: 0.55, transform: [{ rotate: "-20deg" }] },
  copy: { gap: spacing.sm },
  eyebrow: { color: colors.coral, fontSize: 12, lineHeight: 16, letterSpacing: 1.2, fontWeight: "800" },
  title: { color: colors.ink, fontSize: 36, lineHeight: 42, letterSpacing: -0.8, fontWeight: "800" },
  subtitle: { color: colors.muted, fontSize: 17, lineHeight: 26 },
  footer: { marginTop: "auto", paddingTop: spacing.lg, gap: spacing.md },
  promise: { color: colors.muted, fontSize: 12, lineHeight: 18, textAlign: "center" }
});
