"use client";

import { motion } from "framer-motion";
import { cardHoverVariants, gentle } from "@/lib/motion-variants";

interface AnimatedCardProps {
  children: React.ReactNode;
  className?: string;
  /** Disable hover lift effect */
  noHover?: boolean;
}

export default function AnimatedCard({ children, className, noHover }: AnimatedCardProps) {
  return (
    <motion.div
      variants={cardHoverVariants}
      initial="initial"
      animate="animate"
      whileHover={noHover ? undefined : "hover"}
      whileTap={noHover ? undefined : "tap"}
      transition={gentle}
      className={className}
    >
      {children}
    </motion.div>
  );
}
