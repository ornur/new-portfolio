import { createRootRoute, Outlet, useLocation } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { ReactLenis } from "lenis/react";
import { useEffect } from "react";
import { IntlProvider } from "use-intl";

import { AppleStyleDock } from "@/features/nav/NavDock";
import { syncLocaleFromPath, useLocale } from "@/i18n/LocaleStore";
import { messages } from "@/i18n/messages";

const RootLayout = () => {
  const { pathname } = useLocation();
  const lang = useLocale();

  useEffect(() => {
    syncLocaleFromPath(pathname);
  }, [pathname]);

  return (
    <>
      <IntlProvider locale={lang} messages={messages[lang]}>
        <ReactLenis root>
          <main>
            <Outlet />
          </main>
          <AppleStyleDock />
        </ReactLenis>
      </IntlProvider>
      <TanStackRouterDevtools />
    </>
  );
};

export const Route = createRootRoute({
  component: RootLayout,
});
