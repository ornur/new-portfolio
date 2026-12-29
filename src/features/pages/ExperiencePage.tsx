import { lazy, Suspense } from "react";
import { useTranslations } from "use-intl";

import TechText from "@/components/react-bits/TechText";
import { type Job, JobPanel } from "@/features/experience/JobPanel";
import { useBackgroundScale } from "@/hooks/useBackgroundScale";
import { useSEO } from "@/hooks/useSEO";
import { useTheme } from "@/hooks/useTheme";

import { ACCENT } from "./accentColors";

const PixelSnow = lazy(() => import("@/components/react-bits/PixelSnow"));

const SNOW_COLOR = { dark: "#ffffff", light: "#000000" };

export function ExperiencePage() {
  const theme = useTheme();
  const backgroundScale = useBackgroundScale(2);
  const t = useTranslations("Experience");
  const tNav = useTranslations("Nav");

  useSEO({
    description: t("seo.description"),
    title: t("seo.title"),
  });

  const jobs: Job[] = [
    {
      company: t("data.digital_bridge.company"),
      highlights: [
        {
          name: t("data.digital_bridge.highlights.0.name"),
          summary: t("data.digital_bridge.highlights.0.summary"),
        },
        {
          name: t("data.digital_bridge.highlights.1.name"),
          summary: t("data.digital_bridge.highlights.1.summary"),
        },
      ],
      isCurrent: true,
      location: t("data.digital_bridge.location"),
      period: t("data.digital_bridge.period"),
      role: t("data.digital_bridge.role"),
    },
    {
      company: t("data.ziz_inc.company"),
      highlights: [
        {
          name: t("data.ziz_inc.highlights.0.name"),
          summary: t("data.ziz_inc.highlights.0.summary"),
        },
        {
          name: t("data.ziz_inc.highlights.1.name"),
          summary: t("data.ziz_inc.highlights.1.summary"),
        },
      ],
      isCurrent: false,
      location: t("data.ziz_inc.location"),
      period: t("data.ziz_inc.period"),
      role: t("data.ziz_inc.role"),
    },
  ];

  return (
    <div className="relative isolate min-h-dvh px-4 pt-10 pb-32 md:pt-16">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <Suspense fallback={null}>
          <PixelSnow
            accumulate
            brightness={theme === "light" ? 1 : 2}
            className="size-full"
            color={SNOW_COLOR[theme]}
            density={0.5}
            dpr={backgroundScale}
            flakeSize={1}
            glow={0.4}
            lightMode={theme === "light"}
            speed={0.8}
            sway={0.9}
            variant="snowflake"
          />
        </Suspense>
      </div>
      <div className="mx-auto max-w-5xl">
        <h1 className="sr-only">{tNav("experience")}</h1>
        <div aria-hidden className="h-36 md:h-44">
          <TechText
            accentColor={ACCENT[theme]}
            fontSize={96}
            intro="assemble"
            labels={false}
            text={tNav("experience")}
          />
        </div>
        <div className="mt-4 grid gap-6 md:mt-8 md:gap-8">
          {jobs.map((job) => (
            <JobPanel job={job} key={job.company} />
          ))}
        </div>
      </div>
    </div>
  );
}
