import * as motion from "motion/react-m";

const DURATION = 0.5;

/** A solid block slides away to uncover its children as they rise into place. */
export function BoxReveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="relative w-fit overflow-hidden"
      initial="hidden"
      viewport={{ once: true }}
      whileInView="visible"
    >
      <motion.div
        transition={{ delay: 0.25, duration: DURATION }}
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
      >
        {children}
      </motion.div>
      <motion.div
        aria-hidden
        className="bg-highlight pointer-events-none absolute inset-x-0 inset-y-1 z-20"
        transition={{ duration: DURATION, ease: "easeIn" }}
        variants={{
          hidden: { x: "0%" },
          visible: { x: "101%" },
        }}
      />
    </motion.div>
  );
}
