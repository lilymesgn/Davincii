"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import clsx from "clsx";

export default function Card({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className={clsx(
        "group rounded-3xl border border-line dark:border-line-dark bg-white dark:bg-surface-dark",
        "p-7 shadow-card transition-shadow duration-300 hover:shadow-glow",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
