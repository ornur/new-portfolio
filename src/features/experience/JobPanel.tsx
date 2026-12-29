import { useReducedMotion } from "motion/react";
import * as motion from "motion/react-m";

import { cn } from "@/lib/utils";

export interface Job {
  company: string;
  highlights: { name: string; summary: string }[];
  isCurrent: boolean;
  location: string;
  period: string;
  role: string;
}

const WIPE = {
  hidden: { clipPath: "inset(0 100% 0 0 round 1rem)" },
  visible: { clipPath: "inset(0 0% 0 0 round 1rem)" },
};

/** The current job gets the solid accent block; past jobs are outlined. */
export function JobPanel({ job }: { job: Job }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    // A fully clipped element never counts as in view, so the wrapper is watched
    <motion.article
      initial={shouldReduceMotion ? false : "hidden"}
      viewport={{ amount: 0.2, once: true }}
      whileInView="visible"
    >
      <motion.div
        className="border-foreground/20 bg-background grid overflow-hidden rounded-2xl border md:grid-cols-[2fr_3fr]"
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        variants={WIPE}
      >
        <header
          className={cn(
            "flex flex-col justify-between gap-10 p-6 md:p-8",
            job.isCurrent
              ? "bg-highlight text-background"
              : "border-foreground/20 border-b md:border-r md:border-b-0",
          )}
        >
          <h2 className="text-3xl leading-tight font-bold text-balance md:text-4xl">
            {job.company}
          </h2>
          <div>
            <p className="text-lg font-bold">{job.role}</p>
            <p className="mt-1">{job.period}</p>
            <p>{job.location}</p>
          </div>
        </header>
        <ul className="divide-foreground/20 divide-y px-6 md:px-8">
          {job.highlights.map(({ name, summary }) => (
            <li className="py-6 md:py-8" key={name}>
              <h3 className="text-xl font-bold text-balance">{name}</h3>
              <p className="text-foreground/80 mt-3 max-w-[60ch] leading-relaxed text-pretty">
                {summary}
              </p>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.article>
  );
}
