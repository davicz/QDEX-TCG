import { ReactNode, useEffect } from "react";
import * as Haptics from "expo-haptics";

import { useAppStore } from "../store/app-store";

export function AppBoot({ children }: { children: ReactNode }) {
  const markReady = useAppStore((state) => state.markReady);

  useEffect(() => {
    markReady();
    void Haptics.selectionAsync();
  }, [markReady]);

  return <>{children}</>;
}
