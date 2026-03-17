"use client";

import { motion } from "framer-motion";
import { staggerContainerVariants, staggerItemVariants, gentle } from "@/lib/motion-variants";

interface AnimatedListProps {
  children: React.ReactNode;
  className?: string;
  /** Delay before stagger begins (seconds) */
  delay?: number;
}

export default function AnimatedList({ children, className, delay = 0 }: AnimatedListProps) {
  return (
    <motion.div
      variants={{
        ...staggerContainerVariants,
        animate: {
          transition: { staggerChildren: 0.06, delayChildren: delay + 0.1 },
        },
      }}
      initial="initial"
      animate="animate"
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Wrap each child item in this for stagger effect */
export function AnimatedItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={staggerItemVariants} transition={gentle} className={className}>
      {children}
    </motion.div>
  );
}
