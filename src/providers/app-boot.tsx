import { ReactNode, useEffect } from "react";
import * as Haptics from "expo-haptics";
import { useFonts } from "expo-font";
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from "@expo-google-fonts/plus-jakarta-sans";

import { useAppStore } from "../store/app-store";

export function AppBoot({ children }: { children: ReactNode }) {
  const markReady = useAppStore((state) => state.markReady);
  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });

  useEffect(() => {
    markReady();
    void Haptics.selectionAsync();
  }, [markReady]);

  if (!fontsLoaded) return null;

  return <>{children}</>;
}
