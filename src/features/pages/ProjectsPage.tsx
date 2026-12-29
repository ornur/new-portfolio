import { lazy, Suspense } from "react";
import { useTranslations } from "use-intl";

import { ProjectsCarousel } from "@/features/projects/ProjectsCarousel";
import { useBackgroundScale } from "@/hooks/useBackgroundScale";
import { useSEO } from "@/hooks/useSEO";
import { useTheme } from "@/hooks/useTheme";

import { ACCENT } from "./accentColors";

const Scanner = lazy(() => import("@/components/react-bits/Scanner"));

const SCANNER_COLORS = {
  dark: { color1: ACCENT.dark, color2: "#8a9a1c", color3: "#ffffff" },
  light: { color1: ACCENT.light, color2: "#6b7a00", color3: "#000000" },
};

export function ProjectsPage() {
  const theme = useTheme();
  const backgroundScale = useBackgroundScale(1.6);
  const t = useTranslations("Projects");

  useSEO({
    description: t("seo.description"),
    title: t("seo.title"),
  });

  return (
    <div className="relative h-dvh w-full overflow-hidden">
      <h1 className="sr-only">{t("title")}</h1>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Suspense fallback={null}>
          <Scanner
            brightness={0.7}
            dpr={backgroundScale}
            lightMode={theme === "light"}
            {...SCANNER_COLORS[theme]}
          />
        </Suspense>
      </div>
      <ProjectsCarousel />
    </div>
  );
}
