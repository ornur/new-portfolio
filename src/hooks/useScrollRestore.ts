import { useRouter } from "@tanstack/react-router";
import { useEffect } from "react";

import { scrollStore } from "@/lib/scrollStore";

export function useScrollRestore(routeKey: string) {
  const router = useRouter();

  useEffect(() => {
    // The router scrolls to the top on this event, so restore right after it
    const unsubscribe = router.subscribe("onRendered", () => {
      const saved = scrollStore.get(routeKey);
      if (saved > 0) window.scrollTo(0, saved);
    });

    const handleScroll = () => {
      scrollStore.set(routeKey, window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      unsubscribe();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [routeKey, router]);
}
