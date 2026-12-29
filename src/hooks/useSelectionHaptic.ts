import { useWebHaptics } from "web-haptics/react";

export function useSelectionHaptic() {
  const { isSupported, trigger } = useWebHaptics();

  return () => {
    if (isSupported) void trigger("selection");
  };
}
