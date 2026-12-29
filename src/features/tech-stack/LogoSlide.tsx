import { type MotionValue, useReducedMotion, useTransform } from "motion/react";
import * as motion from "motion/react-m";

import type { TechLogo } from "@/features/tech-stack/logos";

// Share of a slide's scroll spent moving; the rest holds it full screen
const ACTIVE_RATIO = 0.75;
const RISE_END = 0.35;
const START_HEIGHT = 58;
const START_RADIUS = 24;
const START_ZOOM = 1.35;

/**
 * A card rises over the previous slide, then grows to fill the screen.
 * Expansion modelled on React Bits' ScrollExpand, with an SVG as its media.
 */
export function LogoSlide({
  index,
  logo,
  logoCount,
  scrollYProgress,
  startWidth,
}: {
  index: number;
  logo: TechLogo;
  logoCount: number;
  scrollYProgress: MotionValue<number>;
  /** Width of the card before it expands, in percent of the screen */
  startWidth: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const start = index / logoCount;
  const active = ACTIVE_RATIO / logoCount;
  const coveredAt = start + 1 / logoCount + active;

  const local = useTransform(scrollYProgress, [start, start + active], [0, 1]);
  const y = useTransform(local, [0, RISE_END], ["100%", "0%"]);
  const expand = useTransform(local, (v) => smoothstep(RISE_END, 1, v));
  const clipPath = useTransform(expand, (e) => {
    const insetX = ((100 - startWidth) / 2) * (1 - e);
    const insetY = ((100 - START_HEIGHT) / 2) * (1 - e);
    return `inset(${insetY}% ${insetX}% round ${START_RADIUS * (1 - e)}px)`;
  });
  const scale = useTransform(expand, [0, 1], [START_ZOOM, 1]);
  const titleProgress = useTransform(local, (v) => smoothstep(0.7, 1, v));
  const titleY = useTransform(titleProgress, [0, 1], [18, 0]);
  const visibility = useTransform(scrollYProgress, (v) =>
    v > start && v <= coveredAt ? "visible" : "hidden",
  );

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center gap-6"
      style={{ backgroundColor: logo.bgColor, clipPath, visibility, y }}
    >
      <motion.img
        alt=""
        className="size-[min(45vh,60vw)] object-contain"
        src={toDataUri(logo)}
        style={{ scale: shouldReduceMotion ? 1 : scale }}
      />
      <motion.a
        className="text-3xl font-medium whitespace-nowrap no-underline"
        href={logo.href}
        rel="noopener noreferrer"
        style={{
          color: logo.textColor,
          opacity: titleProgress,
          y: shouldReduceMotion ? 0 : titleY,
        }}
        target="_blank"
      >
        {logo.title}
      </motion.a>
    </motion.div>
  );
}

function smoothstep(from: number, to: number, value: number) {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

// Images can't inherit CSS color, so bake it into the SVG
function toDataUri({ color, svg }: TechLogo) {
  return `data:image/svg+xml,${encodeURIComponent(svg.replaceAll("currentColor", color))}`;
}
