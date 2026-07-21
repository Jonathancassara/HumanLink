import type { PropsWithChildren, ReactNode } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { colors, spacing } from "@/theme";
import { AppNav } from "./AppNav";

type ScreenProps = PropsWithChildren<{
  activeNav?: "home" | "guardian" | "matches" | "pulse";
  footer?: ReactNode;
  scroll?: boolean;
}>;

export function Screen({ children, activeNav, footer, scroll = true }: ScreenProps) {
  const content = scroll ? (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  ) : (
    <View style={styles.content}>{children}</View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <StatusBar style="dark" />
      <View style={styles.frame}>
        {content}
        {footer}
        {activeNav ? <AppNav active={activeNav} /> : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cream },
  frame: {
    flex: 1,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    backgroundColor: colors.cream,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: "rgba(221,229,224,0.5)"
  },
  scroll: { flex: 1 },
  content: { flexGrow: 1, padding: spacing.lg, paddingBottom: spacing.xl, gap: spacing.md }
});
