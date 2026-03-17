"use client";

import { motion } from "framer-motion";
import { fadeInVariants, slideUpVariants, gentle } from "@/lib/motion-variants";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  /** Direction: "up" slides content up as it fades in, "none" is pure opacity */
  direction?: "up" | "none";
  /** Delay in seconds */
  delay?: number;
}

export default function FadeIn({
  children,
  className,
  direction = "up",
  delay = 0,
}: FadeInProps) {
  const variants = direction === "up" ? slideUpVariants : fadeInVariants;

  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      transition={{ ...gentle, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
