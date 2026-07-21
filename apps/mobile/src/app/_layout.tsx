import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { DemoProvider } from "@/context/DemoContext";
import { LocalizationProvider } from "@/i18n/LocalizationContext";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <LocalizationProvider>
        <DemoProvider>
          <Stack screenOptions={{ headerShown: false, animation: "slide_from_right" }} />
        </DemoProvider>
      </LocalizationProvider>
    </SafeAreaProvider>
  );
}
