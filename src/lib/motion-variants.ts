import type { Variants, Transition } from "framer-motion";

// -- Transition presets --

export const snappy: Transition = {
  duration: 0.25,
  ease: [0.25, 0.1, 0.25, 1],
};

export const gentle: Transition = {
  duration: 0.4,
  ease: [0.22, 1, 0.36, 1],
};

export const spring: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 24,
};

// -- Page transition --

export const pageVariants: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
};

export const pageTransition: Transition = {
  duration: 0.2,
  ease: [0.25, 0.1, 0.25, 1],
};

// -- Fade in (simple) --

export const fadeInVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
};

// -- Slide up --

export const slideUpVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

// -- Stagger container + item --

export const staggerContainerVariants: Variants = {
  initial: {},
  animate: {
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

export const staggerItemVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
};

// -- Card hover --

export const cardHoverVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  hover: { y: -2, transition: { duration: 0.15 } },
  tap: { scale: 0.98 },
};

// -- Scale in (for modals, overlays) --

export const scaleInVariants: Variants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
};
