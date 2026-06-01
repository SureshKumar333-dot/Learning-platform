"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface ProgressBarProps {
  value: number;
  color?: string;
  delay?: number;
}

const colorMap: Record<string, string> = {
  violet: "from-violet-500 to-indigo-500",
  pink: "from-pink-500 to-rose-500",
  emerald: "from-emerald-500 to-teal-500",
  amber: "from-amber-500 to-orange-500",
};

export function ProgressBar({ value, color = "violet", delay = 0 }: ProgressBarProps) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), delay * 1000 + 400);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div className="relative w-full h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
      <motion.div
        className={`h-full rounded-full bg-gradient-to-r ${colorMap[color] || colorMap.violet}`}
        initial={{ width: "0%" }}
        animate={{ width: animated ? `${value}%` : "0%" }}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      />
    </div>
  );
}