"use client";

import { MotionConfig } from "framer-motion";

/**
 * Respects the visitor's "reduce motion" setting for every framer-motion animation.
 * Doing this here (instead of branching on useReducedMotion() in each component)
 * keeps server and client HTML identical, so hydration never fails.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
