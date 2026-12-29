import { useMotionValueEvent, useScroll } from "motion/react";
import * as motion from "motion/react-m";
import { lazy, Suspense, useRef, useState } from "react";
import { useTranslations } from "use-intl";

import TechText from "@/components/react-bits/TechText";
import { ScrollDownText } from "@/components/ui/ScrollDownText";
import { TECH_LOGOS } from "@/features/tech-stack/logos";
import { LogoSlide } from "@/features/tech-stack/LogoSlide";
import { useBackgroundScale } from "@/hooks/useBackgroundScale";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { useScrollRestore } from "@/hooks/useScrollRestore";
import { useSEO } from "@/hooks/useSEO";
import { useTheme } from "@/hooks/useTheme";

import { ACCENT } from "./accentColors";

const GhostFibers = lazy(() => import("@/components/react-bits/GhostFibers"));

export function TechStackPage() {
  const outerRef = useRef<HTMLDivElement>(null);
  const [isIntroCovered, setIsIntroCovered] = useState(false);

  const t = useTranslations("TechStack");
  const theme = useTheme();
  const isMobile = useIsMobile();
  const backgroundScale = useBackgroundScale(0.8);
  useScrollRestore("/tech-stack");
  useSEO({
    description: t("seo.description"),
    title: t("seo.title"),
  });

  const { scrollYProgress } = useScroll({
    offset: ["start start", "end end"],
    target: outerRef,
  });

  // The first logo fills the screen by the end of its share of the scroll
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setIsIntroCovered(value >= 1 / TECH_LOGOS.length);
  });

  return (
    <div
      ref={outerRef}
      style={{ height: `${TECH_LOGOS.length * (isMobile ? 700 : 1100)}px` }}
    >
      <h1 className="sr-only">{t("title")}</h1>
      <ScrollDownText />
      <motion.div
        className="scroll-progress-indicator scroll-progress-indicator--difference"
        style={{
          scaleX: scrollYProgress,
        }}
      />
      <div className="sticky top-0 isolate h-screen overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10">
          <Suspense fallback={null}>
            <GhostFibers
              brightness={0.8}
              className="size-full"
              dpr={backgroundScale}
              glowColor={ACCENT[theme]}
              lightMode={theme === "light"}
              lineColor={ACCENT[theme]}
              paused={isIntroCovered}
            />
          </Suspense>
        </div>
        <div
          aria-hidden
          className="absolute inset-0 m-auto h-40 w-[min(92vw,60rem)]"
        >
          <TechText
            accentColor={ACCENT[theme]}
            fontSize={96}
            intro="assemble"
            labels={false}
            sweep={!isIntroCovered}
            text={t("title")}
          />
        </div>
        {TECH_LOGOS.map((logo, i) => (
          <LogoSlide
            index={i}
            key={logo.title}
            logo={logo}
            logoCount={TECH_LOGOS.length}
            scrollYProgress={scrollYProgress}
            startWidth={isMobile ? 72 : 42}
          />
        ))}
      </div>
    </div>
  );
}
