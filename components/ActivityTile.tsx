"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";

const intensityColors = [
  "rgba(255,255,255,0.05)",
  "rgba(139,92,246,0.2)",
  "rgba(139,92,246,0.4)",
  "rgba(139,92,246,0.65)",
  "rgba(139,92,246,1)",
];

// Fixed seed data — no Math.random() on server
const FIXED_DATA = [
  [0,2,1,3,0,4,2],[1,0,3,2,4,1,0],[2,3,0,4,1,2,3],[0,1,2,0,3,4,1],
  [3,0,4,1,2,0,3],[1,2,0,3,4,2,1],[0,3,1,4,0,2,3],[2,1,3,0,4,1,2],
  [4,0,2,3,1,0,4],[1,3,0,2,4,3,1],[0,2,4,1,3,0,2],[3,1,0,4,2,1,3],
  [2,4,1,0,3,2,4],[0,1,3,2,0,4,1],[4,2,0,3,1,2,0],[3,0,4,1,2,3,4],
];

export function ActivityTile() {
  const total = useMemo(() => FIXED_DATA.flat().filter((v) => v > 0).length, []);

  return (
    <article
      className="relative col-span-2 md:col-span-1 rounded-2xl border border-white/5 p-5 hover:border-white/10 transition-colors duration-300 overflow-hidden"
      style={{ background: "#0f0f12" }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.3), transparent)" }}
      />

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "rgba(139,92,246,0.1)" }}>
            <Activity className="w-3.5 h-3.5" style={{ color: "#a78bfa" }} />
          </div>
          <h2 className="text-sm font-semibold" style={{ color: "rgba(255,255,255,0.8)" }}>Activity</h2>
        </div>
        <span className="text-xs font-mono" style={{ color: "rgba(255,255,255,0.3)" }}>{total} sessions</span>
      </div>

      <div className="overflow-x-auto">
        <div className="flex gap-[3px]">
          {FIXED_DATA.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((value, di) => (
                <motion.div
                  key={di}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: (wi * 7 + di) * 0.003,
                    type: "spring",
                    stiffness: 400,
                    damping: 25,
                  }}
                  className="w-3 h-3 rounded-sm hover:scale-125 transition-transform cursor-pointer"
                  style={{ background: intensityColors[value] }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 mt-3">
        <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.2)" }}>Less</span>
        {intensityColors.map((color, i) => (
          <div key={i} className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
        ))}
        <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.2)" }}>More</span>
      </div>
    </article>
  );
}