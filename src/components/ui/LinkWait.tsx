import { createLink, useNavigate } from "@tanstack/react-router";

import { transitionStore } from "@/features/loader/TransitionStore";
import { useSelectionHaptic } from "@/hooks/useSelectionHaptic";

function BasicLink({ href, onClick, ...props }: React.ComponentProps<"a">) {
  const navigate = useNavigate();
  const triggerHaptic = useSelectionHaptic();

  const navigateWithTransition = async (to: string) => {
    transitionStore.begin();
    try {
      await transitionStore.awaitDrawComplete();
      await navigate({ to });
    } finally {
      transitionStore.startScaling();
    }
  };

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    triggerHaptic();
    const opensElsewhere =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!href || opensElsewhere || prefersReducedMotion) {
      onClick?.(event);
      return;
    }

    event.preventDefault();
    if (href === window.location.pathname || transitionStore.isActive) return;
    void navigateWithTransition(href);
  };

  return (
    <a href={href} {...props} onClick={handleClick}>
      {props.children}
    </a>
  );
}

export const WaitLink = createLink(BasicLink);
