import { lazy, Suspense } from "react";
import { FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa6";
import { useTranslations } from "use-intl";

import TechText from "@/components/react-bits/TechText";
import { BoxReveal } from "@/components/ui/BoxReveal";
import { useBackgroundScale } from "@/hooks/useBackgroundScale";
import { useSEO } from "@/hooks/useSEO";
import { useTheme } from "@/hooks/useTheme";

import { ACCENT } from "./accentColors";

const GradientASCII = lazy(
  () => import("@/components/react-bits/GradientASCII"),
);

const ASCII_COLORS = {
  dark: ["#1c2000", "#8a9a1c", ACCENT.dark],
  light: ["#dfe6a0", "#8a9a1c", ACCENT.light],
};

const SOCIAL_LINKS = [
  { href: "https://github.com/ornur", Icon: FaGithub, label: "GitHub" },
  { href: "https://t.me/nurda_oryn", Icon: FaTelegram, label: "Telegram" },
  {
    href: "https://www.linkedin.com/in/ornur/",
    Icon: FaLinkedin,
    label: "LinkedIn",
  },
];

export function HomePage() {
  const theme = useTheme();
  const backgroundScale = useBackgroundScale(2);
  const t = useTranslations("Home");

  useSEO({
    description: t("seo.description"),
    title: t("seo.title"),
  });

  return (
    <div className="relative isolate flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-4 pt-4 pb-24 text-center">
      <BoxReveal>
        <img
          alt="Nurdaulet Orynbassarov"
          className="mb-6 aspect-square shrink-0 rounded-full object-cover"
          fetchPriority="high"
          height={300}
          src="/me.webp"
          width={300}
        />
      </BoxReveal>
      <h1 className="sr-only">{t("name")}</h1>
      <div aria-hidden className="h-24 w-full max-w-2xl md:h-28">
        <TechText
          accentColor={ACCENT[theme]}
          fontSize={64}
          intro="assemble"
          labels={false}
          text={t("name")}
        />
      </div>
      <BoxReveal>
        <p className="text-lg font-medium">{t("profession")}</p>
      </BoxReveal>
      <BoxReveal>
        <ul className="mt-3 flex gap-1">
          {SOCIAL_LINKS.map(({ href, Icon, label }) => (
            <li key={href}>
              <a
                aria-label={label}
                className="hover:text-background hover:bg-highlight focus-visible:ring-highlight grid size-12 place-items-center rounded-full transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-inset"
                href={href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon aria-hidden className="size-7" />
              </a>
            </li>
          ))}
        </ul>
      </BoxReveal>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Suspense fallback={null}>
          <GradientASCII
            cellSize={18}
            characters="01<>/{}[]=+*AI"
            colors={ASCII_COLORS[theme]}
            dpr={backgroundScale}
            fontFamily="Space Mono"
            gradientOpacity={0.35}
            lightMode={theme === "light"}
            shape="horizon"
          />
        </Suspense>
      </div>
    </div>
  );
}
