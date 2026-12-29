import { claudeSvg } from "@/components/svg-logos/claude";
import { dockerSvg } from "@/components/svg-logos/docker";
import { motionSvg } from "@/components/svg-logos/motion";
import { nextjsSvg } from "@/components/svg-logos/nextjs";
import { reactSvg } from "@/components/svg-logos/react";
import { reactBitsSvg } from "@/components/svg-logos/reactBits";
import { shadcnSvg } from "@/components/svg-logos/shadcn";
import { tailwindSvg } from "@/components/svg-logos/tailwind";
import { tanstackSvg } from "@/components/svg-logos/tanstack";
import { typescriptSvg } from "@/components/svg-logos/typescript";
import { vercelSvg } from "@/components/svg-logos/vercel";
import { viteSvg } from "@/components/svg-logos/vite";
import { zodSvg } from "@/components/svg-logos/zod";

export interface TechLogo {
  bgColor: string;
  color: string;
  href: string;
  svg: string;
  textColor: string;
  title: string;
}

// Neighbours need contrasting backgrounds, or the expanding card is invisible
export const TECH_LOGOS: TechLogo[] = [
  // AI
  {
    bgColor: "#d97757",
    color: "#faf9f5",
    href: "https://claude.com",
    svg: claudeSvg,
    textColor: "#141413",
    title: "Claude",
  },
  // Language and frameworks
  {
    bgColor: "#faf9f8",
    color: "#3178c6",
    href: "https://www.typescriptlang.org",
    svg: typescriptSvg,
    textColor: "#3178c6",
    title: "TypeScript",
  },
  {
    bgColor: "#20232a",
    color: "#61dbfb",
    href: "https://react.dev",
    svg: reactSvg,
    textColor: "#61dbfb",
    title: "React",
  },
  {
    bgColor: "#ffffff",
    color: "#000000",
    href: "https://nextjs.org",
    svg: nextjsSvg,
    textColor: "#000000",
    title: "Next.js",
  },
  {
    bgColor: "#000000",
    color: "#ffffff",
    href: "https://tanstack.com",
    svg: tanstackSvg,
    textColor: "#ffffff",
    title: "TanStack",
  },
  // Data validation
  {
    bgColor: "#ffffff",
    color: "#3068b7",
    href: "https://zod.dev",
    svg: zodSvg,
    textColor: "#3068b7",
    title: "Zod",
  },
  // Styling, components and motion
  {
    bgColor: "#0f172a",
    color: "#06b6d4",
    href: "https://tailwindcss.com",
    svg: tailwindSvg,
    textColor: "#06b6d4",
    title: "Tailwind CSS",
  },
  {
    bgColor: "#ffffff",
    color: "#000000",
    href: "https://ui.shadcn.com",
    svg: shadcnSvg,
    textColor: "#000000",
    title: "shadcn/ui",
  },
  {
    bgColor: "#120f17",
    color: "#ffffff",
    href: "https://reactbits.dev",
    svg: reactBitsSvg,
    textColor: "#ffffff",
    title: "React Bits",
  },
  {
    bgColor: "#FFF312",
    color: "#000000",
    href: "https://motion.dev/",
    svg: motionSvg,
    textColor: "#000000",
    title: "Motion",
  },
  // Build and deploy
  {
    bgColor: "#232323",
    color: "#863BFF",
    href: "https://vitejs.dev",
    svg: viteSvg,
    textColor: "#ffffff",
    title: "Vite",
  },
  {
    bgColor: "#2496ed",
    color: "#ffffff",
    href: "https://www.docker.com",
    svg: dockerSvg,
    textColor: "#000000",
    title: "Docker",
  },
  {
    bgColor: "#000000",
    color: "#ffffff",
    href: "https://vercel.com",
    svg: vercelSvg,
    textColor: "#ffffff",
    title: "Vercel",
  },
];
