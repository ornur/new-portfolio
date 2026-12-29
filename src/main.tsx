import { createRouter, RouterProvider } from "@tanstack/react-router";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { LazyMotion, MotionConfig } from "motion/react";
import { StrictMode } from "react";
import ReactDOM from "react-dom/client";

import "./styles/index.css";
import ScreenTransition from "./features/loader/ScreenTransition";
import { routeTree } from "./routeTree.gen";

const loadFeatures = () =>
  import("./lib/motion-features").then((m) => m.default);

const router = createRouter({ routeTree });

// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const rootElement = document.getElementById("root")!;
// Drop the prerendered crawler fallback before React takes over
rootElement.replaceChildren();

ReactDOM.createRoot(rootElement).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadFeatures}>
        <ScreenTransition />
        <RouterProvider router={router} />
        <SpeedInsights />
        <Analytics />
      </LazyMotion>
    </MotionConfig>
  </StrictMode>,
);
