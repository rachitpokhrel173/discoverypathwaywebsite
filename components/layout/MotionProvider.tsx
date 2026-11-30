"use client";

import { MotionConfig } from "framer-motion";

// Respect the visitor's "reduce motion" setting for every framer-motion animation.
// (The CSS rule in globals.css only covers CSS animations.)
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
