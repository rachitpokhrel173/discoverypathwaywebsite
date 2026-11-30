"use client";

import { motion } from "framer-motion";

// A small slide-up on page change. No fade from transparent: the server-rendered page
// stays visible before JavaScript loads, which matters on slow mobile data.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ y: 8 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
