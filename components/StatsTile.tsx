"use client";

import { motion } from "framer-motion";
import { Clock, TrendingUp, CheckCircle2 } from "lucide-react";

interface StatsTileProps {
  totalCourses: number;
  avgProgress: number;
}

export function StatsTile({ totalCourses, avgProgress }: StatsTileProps) {
  const stats = [
    { label: "Courses Active", value: totalCourses, suffix: "", icon: CheckCircle2, color: "#34d399", bg: "rgba(16,185,129,0.1)" },
    { label: "Avg Progress", value: avgProgress, suffix: "%", icon: TrendingUp, color: "#a78bfa", bg: "rgba(139,92,246,0.1)" },
    { label: "Hours This Week", value: 12, suffix: "h", icon: Clock, color: "#f472b6", bg: "rgba(236,72,153,0.1)" },
  ];

  return (
    <article className="rounded-2xl border border-white/5 p-5 hover:border-white/10 transition-colors duration-300" style={{ background: "#0f0f12" }}>
      <p className="text-xs uppercase tracking-wider mb-4" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "monospace" }}>Overview</p>
      <div className="flex flex-col gap-3">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div key={stat.label} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 + 0.5 }} className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: stat.bg }}>
                  <Icon className="w-3.5 h-3.5" style={{ color: stat.color }} />
                </div>
                <span className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{stat.label}</span>
              </div>
              <span className="text-sm font-bold font-mono text-white">{stat.value}{stat.suffix}</span>
            </motion.div>
          );
        })}
      </div>
    </article>
  );
}