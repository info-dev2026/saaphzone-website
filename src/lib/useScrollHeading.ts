"use client";

import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";

export function useScrollHeading() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start center"],
  });

  // Starts 60px lower and rises to 0 as it enters viewport
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.6, 1], [0, 0.7, 1]);
  const letterSpacing = useTransform(scrollYProgress, [0, 1], ["0.02em", "-0.02em"]);

  return { ref, y, opacity, letterSpacing };
}