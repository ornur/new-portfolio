import { useState } from "react";
import { FaGithub } from "react-icons/fa6";

import { cn } from "@/lib/utils";

interface FolderProps {
  codeUrl: string;
  demoUrl: string;
  image: string;
  title: string;
}

const PAPER_CLASS =
  "absolute bottom-[10%] left-1/2 z-20 overflow-hidden rounded-[10px] outline-none transition-all duration-300 ease-in-out focus-visible:ring-2 focus-visible:ring-foreground";
const CLOSED_PAPER_CLASS =
  "-translate-x-1/2 translate-y-[10%] group-hover:translate-y-0";
const FRONT_CLASS =
  "absolute inset-0 z-30 origin-bottom rounded-[5px_10px_10px_10px] bg-highlight transition-all duration-300 ease-in-out";

/** Adapted from React Bits' Folder: opens to reveal the source and live links. */
export function Folder({ codeUrl, demoUrl, image, title }: FolderProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="scale-160 lg:scale-200">
      <div
        className={cn(
          "group relative h-20 w-25 rounded-[0_10px_10px_10px] bg-(--folder-back) transition-transform duration-200 ease-in",
          open ? "translate-y-6" : "hover:-translate-y-2",
        )}
      >
        <span className="absolute bottom-[98%] left-0 h-2.5 w-7.5 rounded-t-[5px] bg-(--folder-back)" />

        <div inert={!open}>
          <a
            aria-label={`${title} – GitHub`}
            className={cn(
              PAPER_CLASS,
              "grid h-[80%] place-items-center bg-white text-black",
              open
                ? "w-[50%] -translate-x-[160%] -translate-y-[70%] -rotate-10 hover:scale-110"
                : `w-[70%] ${CLOSED_PAPER_CLASS}`,
            )}
            href={codeUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            <FaGithub aria-hidden className="size-1/2" />
          </a>
          <a
            aria-label={`${title} – ${new URL(demoUrl).hostname}`}
            className={cn(
              PAPER_CLASS,
              "bg-neutral-200",
              open
                ? "h-[75%] w-[120%] -translate-x-[20%] -translate-y-[80%] rotate-10 hover:scale-110"
                : `h-[70%] w-[80%] ${CLOSED_PAPER_CLASS}`,
            )}
            href={demoUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            <img
              alt=""
              className="size-full object-cover object-top"
              draggable={false}
              loading="lazy"
              src={image}
            />
          </a>
        </div>

        <div
          className={cn(
            FRONT_CLASS,
            open
              ? "transform-[skew(15deg)_scaleY(0.6)]"
              : "group-hover:transform-[skew(15deg)_scaleY(0.6)]",
          )}
        />
        <div
          className={cn(
            FRONT_CLASS,
            open
              ? "transform-[skew(-15deg)_scaleY(0.6)]"
              : "group-hover:transform-[skew(-15deg)_scaleY(0.6)]",
          )}
        />
        <button
          aria-expanded={open}
          className={cn(
            "text-background focus-visible:ring-foreground absolute inset-x-0 bottom-0 z-40 cursor-pointer rounded-[10px] px-2 text-center text-xs leading-tight font-bold outline-none focus-visible:ring-2",
            open ? "h-3/5" : "h-full",
          )}
          onClick={() => setOpen((current) => !current)}
          type="button"
        >
          {title}
        </button>
      </div>
    </div>
  );
}
