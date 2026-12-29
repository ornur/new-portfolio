import { useEffect, useState, useSyncExternalStore } from "react";

const SETTLE_MS = 1500;
const SAMPLE_MS = 1000;
const MAX_SAMPLES = 6;
const STALL_MS = 500;
const MIN_FPS = 45;
const MIN_GAIN = 1.1;
const MIN_QUALITY = 0.4;
const QUALITY_STEP = 0.7;

// Kept across pages, so a slow device only has to be measured once
let quality = 1;
let isSettled = false;

/**
 * Resolution scale for full-screen WebGL backgrounds. Shader cost grows with
 * pixel count, so large screens render at reduced resolution and stretch, and
 * devices that still drop frames step down further.
 */
export function useBackgroundScale(maxMegapixels: number) {
  const [currentQuality, setCurrentQuality] = useState(quality);
  const megapixels = useSyncExternalStore(subscribeToResize, getMegapixels);

  useEffect(() => {
    let raf = 0;
    let frames = 0;
    let samples = 0;
    let sampleStart = 0;
    let previous = 0;
    let beforeStep: null | { fps: number; quality: number } = null;

    const changeQuality = (next: number) => {
      quality = next;
      setCurrentQuality(next);
    };

    const judge = (fps: number) => {
      if (beforeStep && fps < beforeStep.fps * MIN_GAIN) {
        // Fewer pixels didn't help, so the frame rate is limited elsewhere,
        // for example by a phone's low power mode
        changeQuality(beforeStep.quality);
        isSettled = true;
      } else if (fps < MIN_FPS && quality > MIN_QUALITY) {
        beforeStep = { fps, quality };
        changeQuality(Math.max(MIN_QUALITY, quality * QUALITY_STEP));
      } else {
        beforeStep = null;
      }
    };

    const sample = (now: number) => {
      // A long gap means a paused tab or a loading page, not a slow GPU
      if (!sampleStart || now - previous > STALL_MS) {
        sampleStart = now;
        frames = 0;
      } else {
        frames++;
      }
      previous = now;

      const elapsed = now - sampleStart;
      if (elapsed >= SAMPLE_MS) {
        judge((frames * 1000) / elapsed);
        samples++;
        sampleStart = now;
        frames = 0;
      }
      if (samples < MAX_SAMPLES && !isSettled) {
        raf = requestAnimationFrame(sample);
      }
    };

    const timeout = window.setTimeout(() => {
      if (!isSettled) raf = requestAnimationFrame(sample);
    }, SETTLE_MS);

    return () => {
      window.clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, []);

  return Math.min(1, Math.sqrt(maxMegapixels / megapixels)) * currentQuality;
}

// Rounded, so a phone's address bar sliding away doesn't resize the canvas
function getMegapixels() {
  const megapixels = (window.innerWidth * window.innerHeight) / 1e6;
  return Math.max(0.1, Math.round(megapixels * 10) / 10);
}

function subscribeToResize(onStoreChange: () => void) {
  window.addEventListener("resize", onStoreChange);
  return () => window.removeEventListener("resize", onStoreChange);
}
