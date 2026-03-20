import { useEffect } from "react";

import { startMockServer } from "@/src/mocks/server";
import { useInventoryStore } from "@/src/state/useInventoryStore";

export function useBootstrapApp() {
  const bootstrap = useInventoryStore((state) => state.bootstrap);

  useEffect(() => {
    startMockServer();
    bootstrap().catch(() => {
      // Handled by global store error state.
    });
  }, [bootstrap]);
}
