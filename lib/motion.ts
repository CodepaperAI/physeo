"use client";

import { useReducedMotion, type Variants, type Transition } from "framer-motion";

const spring: Transition = { type: "spring", stiffness: 260, damping: 28, mass: 0.9 };
const springSoft: Transition = { type: "spring", stiffness: 180, damping: 24 };

export function useMotionPresets() {
  const reduce = useReducedMotion();

  const staggerParent: Variants = {
    hidden: {},
    show: {
      transition: reduce ? { staggerChildren: 0 } : { staggerChildren: 0.08, delayChildren: 0.05 },
    },
  };

  const fadeUp: Variants = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.01 } } }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: spring },
      };

  const fadeIn: Variants = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.01 } } }
    : {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
      };

  const cardHover = reduce
    ? {}
    : {
        whileHover: { y: -6, transition: springSoft },
        whileTap: { y: -2, transition: { duration: 0.12 } },
      };

  const buttonPress = reduce
    ? {}
    : {
        whileHover: { scale: 1.02, transition: springSoft },
        whileTap: { scale: 0.97, transition: { duration: 0.12 } },
      };

  return { reduce, staggerParent, fadeUp, fadeIn, cardHover, buttonPress };
}
