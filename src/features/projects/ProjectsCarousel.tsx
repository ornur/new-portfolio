import Autoplay from "embla-carousel-autoplay";
import { useState } from "react";
import { useTranslations } from "use-intl";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Folder } from "@/components/ui/Folder";
import { useIsMobile, usePrefersReducedMotion } from "@/hooks/useMediaQuery";

import { projects } from "./projects";

const CONTROL_CLASS =
  "dark:bg-neon dark:text-background scale-150 lg:top-auto lg:-bottom-6 lg:left-1/2 lg:translate-y-0 lg:scale-125";

export function ProjectsCarousel() {
  const t = useTranslations("Projects");
  const isMobile = useIsMobile();
  const prefersReducedMotion = usePrefersReducedMotion();
  // Stops for good once someone hovers, drags or focuses a folder
  const [autoplay] = useState(() =>
    Autoplay({ delay: 4000, stopOnMouseEnter: true }),
  );

  return (
    <Carousel
      className="absolute top-1/2 left-1/2 w-full max-w-xs -translate-x-1/2 -translate-y-1/2 lg:max-w-7xl"
      opts={{ align: "start" }}
      orientation={isMobile ? "vertical" : "horizontal"}
      plugins={prefersReducedMotion ? [] : [autoplay]}
    >
      <CarouselContent className="h-90">
        {projects.map((project) => (
          <CarouselItem
            className="grid cursor-grab place-items-center lg:basis-1/3"
            key={project.title}
          >
            <Folder {...project} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious
        aria-label={t("previous")}
        className={`${CONTROL_CLASS} lg:-translate-x-12`}
        variant="default"
      />
      <CarouselNext
        aria-label={t("next")}
        className={`${CONTROL_CLASS} lg:right-auto lg:translate-x-4`}
        variant="default"
      />
    </Carousel>
  );
}
