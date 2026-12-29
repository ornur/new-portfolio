import {
  AnimatePresence,
  type MotionValue,
  type SpringOptions,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import * as motion from "motion/react-m";
import { createContext, use, useMemo, useRef, useState } from "react";

import { useIsMobile } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const ITEM_SIZE = 40;
const MAGNIFIED_SIZE = 80;
const MAGNIFY_DISTANCE = 150;
const PANEL_HEIGHT = 64;
const EXPANDED_HEIGHT = 128;
const SPRING: SpringOptions = { damping: 12, mass: 0.1, stiffness: 150 };

interface DockItemContextValue {
  isLabelVisible: boolean;
  width: MotionValue<number>;
}

interface DockPartProps {
  children: React.ReactNode;
  className?: string;
}

const DockContext = createContext<MotionValue<number> | null>(null);
const DockItemContext = createContext<DockItemContextValue | null>(null);

export function Dock({ children, className }: DockPartProps) {
  const mouseX = useMotionValue(Infinity);
  const isHovered = useMotionValue(0);
  const height = useSpring(
    useTransform(isHovered, [0, 1], [PANEL_HEIGHT, EXPANDED_HEIGHT]),
    SPRING,
  );

  return (
    <motion.div
      className="mx-2 flex max-w-full items-end overflow-x-auto"
      style={{ height }}
    >
      <div
        className={cn("mx-auto flex w-fit gap-4 rounded-2xl px-4", className)}
        onMouseLeave={() => {
          isHovered.set(0);
          mouseX.set(Infinity);
        }}
        onMouseMove={({ clientX }) => {
          isHovered.set(1);
          mouseX.set(clientX);
        }}
        style={{ height: PANEL_HEIGHT }}
      >
        <DockContext value={mouseX}>{children}</DockContext>
      </div>
    </motion.div>
  );
}

export function DockIcon({ children, className }: DockPartProps) {
  const { width } = useDockItem();
  const iconWidth = useTransform(width, (value) => value / 2);

  return (
    <motion.span
      aria-hidden
      className={cn("flex items-center justify-center", className)}
      style={{ width: iconWidth }}
    >
      {children}
    </motion.span>
  );
}

/**
 * Handles magnification and the tooltip. The link or button inside it is the
 * actual control; its focus events bubble up to here.
 */
export function DockItem({ children, className }: DockPartProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const mouseX = useDock();
  const [isLabelVisible, setIsLabelVisible] = useState(false);

  const mouseDistance = useTransform(mouseX, (value) => {
    const rect = ref.current?.getBoundingClientRect() ?? { width: 0, x: 0 };
    return value - rect.x - rect.width / 2;
  });
  const animatedWidth = useSpring(
    useTransform(
      mouseDistance,
      [-MAGNIFY_DISTANCE, 0, MAGNIFY_DISTANCE],
      [ITEM_SIZE, MAGNIFIED_SIZE, ITEM_SIZE],
    ),
    SPRING,
  );
  const staticWidth = useMotionValue(ITEM_SIZE);
  const width = isMobile ? staticWidth : animatedWidth;

  const context = useMemo(
    () => ({ isLabelVisible: isLabelVisible && !isMobile, width }),
    [isLabelVisible, isMobile, width],
  );

  return (
    <DockItemContext value={context}>
      <motion.div
        className={cn("relative aspect-square rounded-full", className)}
        onBlur={() => setIsLabelVisible(false)}
        onFocus={(event) =>
          setIsLabelVisible(event.target.matches(":focus-visible"))
        }
        onHoverEnd={() => setIsLabelVisible(false)}
        onHoverStart={() => setIsLabelVisible(true)}
        ref={ref}
        style={{ width }}
      >
        {children}
      </motion.div>
    </DockItemContext>
  );
}

export function DockLabel({ children }: Pick<DockPartProps, "children">) {
  const { isLabelVisible } = useDockItem();

  return (
    <AnimatePresence>
      {isLabelVisible && (
        <motion.span
          animate={{ opacity: 1, y: -10 }}
          aria-hidden
          className="pointer-events-none absolute -top-6 left-1/2 w-fit rounded-md border border-gray-200 bg-gray-100 px-2 py-0.5 text-xs whitespace-pre text-neutral-700 dark:border-neutral-900 dark:bg-neutral-800 dark:text-white"
          exit={{ opacity: 0, y: 0 }}
          initial={{ opacity: 0, y: 0 }}
          style={{ x: "-50%" }}
          transition={{ duration: 0.2 }}
        >
          {children}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

function useDock() {
  const context = use(DockContext);
  if (!context) throw new Error("DockItem must be used within a Dock");
  return context;
}

function useDockItem() {
  const context = use(DockItemContext);
  if (!context) throw new Error("Dock parts must be used within a DockItem");
  return context;
}
