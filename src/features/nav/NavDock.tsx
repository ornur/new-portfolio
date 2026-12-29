import { useLocation, useNavigate } from "@tanstack/react-router";
import {
  BriefcaseBusiness,
  Database,
  FolderCode,
  HomeIcon,
  Moon,
  Sun,
} from "lucide-react";
import { useTranslations } from "use-intl";

import { WaitLink } from "@/components/ui/LinkWait";
import { Dock, DockIcon, DockItem, DockLabel } from "@/features/nav/Dock";
import { useSelectionHaptic } from "@/hooks/useSelectionHaptic";
import { toggleTheme, useTheme } from "@/hooks/useTheme";
import { localizePath, stripLocaleFromPath } from "@/i18n/localePaths";
import { changeLocale, locales, useLocale } from "@/i18n/LocaleStore";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", Icon: HomeIcon, labelKey: "home" },
  { href: "/tech-stack", Icon: Database, labelKey: "techStack" },
  { href: "/experience", Icon: BriefcaseBusiness, labelKey: "experience" },
  { href: "/projects", Icon: FolderCode, labelKey: "projects" },
] as const;

const CONTROL_CLASS =
  "focus-visible:ring-highlight focus-visible:ring-offset-background grid size-full cursor-pointer place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
const IDLE_ITEM_CLASS =
  "dark:bg-foreground/20 dark:hover:bg-foreground/10 active:bg-neon dark:active:bg-neon bg-black/10 hover:bg-black/15";
const ACTIVE_ITEM_CLASS =
  "bg-neon dark:text-background dark:hover:bg-background dark:hover:text-neon transition-colors duration-300";

export function AppleStyleDock() {
  const { pathname } = useLocation();
  const lang = useLocale();
  const t = useTranslations("Nav");
  const basePath = stripLocaleFromPath(pathname);

  return (
    <nav className="fixed bottom-2 left-1/2 z-10 max-w-full -translate-x-1/2">
      <Dock className="dark:border-foreground/30 items-end border border-black/20 bg-white pb-3 dark:bg-black">
        {LINKS.map(({ href, Icon, labelKey }) => (
          <DockItem
            className={basePath === href ? ACTIVE_ITEM_CLASS : IDLE_ITEM_CLASS}
            key={href}
          >
            <DockLabel>{t(labelKey)}</DockLabel>
            <WaitLink
              activeOptions={{ exact: true }}
              aria-label={t(labelKey)}
              className={CONTROL_CLASS}
              preload="intent"
              to={localizePath(href, lang)}
            >
              <DockIcon>
                <Icon className="size-full" />
              </DockIcon>
            </WaitLink>
          </DockItem>
        ))}
        <ThemeDock />
        <LanguageDock />
      </Dock>
    </nav>
  );
}

function LanguageDock() {
  const t = useTranslations("Nav");
  const lang = useLocale();
  const navigate = useNavigate();
  const triggerHaptic = useSelectionHaptic();
  const { pathname } = useLocation();

  const handleLocaleChange = () => {
    triggerHaptic();
    const next = locales[(locales.indexOf(lang) + 1) % locales.length];
    changeLocale(next);
    void navigate({ to: localizePath(pathname, next) });
  };

  return (
    <DockItem
      className={cn(
        IDLE_ITEM_CLASS,
        "text-sm transition-[background-color,color,font-size] duration-120 hover:text-2xl",
      )}
    >
      <DockLabel>{t("language")}</DockLabel>
      <button
        aria-label={`${t("language")}: ${lang.toUpperCase()}`}
        className={CONTROL_CLASS}
        onClick={handleLocaleChange}
        type="button"
      >
        <DockIcon className="leading-none font-bold">
          {lang.toUpperCase()}
        </DockIcon>
      </button>
    </DockItem>
  );
}

function ThemeDock() {
  const t = useTranslations("Nav");
  const theme = useTheme();
  const triggerHaptic = useSelectionHaptic();
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <DockItem className={IDLE_ITEM_CLASS}>
      <DockLabel>{t("theme")}</DockLabel>
      <button
        aria-label={t("theme")}
        className={CONTROL_CLASS}
        onClick={() => {
          triggerHaptic();
          toggleTheme();
        }}
        type="button"
      >
        <DockIcon>
          <Icon className="animate-in fade-in size-full" key={theme} />
        </DockIcon>
      </button>
    </DockItem>
  );
}
