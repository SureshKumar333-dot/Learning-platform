"use client";

import { motion } from "framer-motion";
import { Flame, Star } from "lucide-react";

interface HeroTileProps {
  name: string;
  streak: number;
}

export function HeroTile({ name, streak }: HeroTileProps) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <article className="relative col-span-2 rounded-2xl overflow-hidden border border-white/5 p-6 min-h-[160px] flex flex-col justify-between group" style={{ background: "#0f0f12" }}>
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-0 left-0 w-2/3 h-full" style={{ background: "linear-gradient(135deg, rgba(139,92,246,0.3), rgba(99,102,241,0.2), transparent)" }} />
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2" style={{ background: "linear-gradient(315deg, rgba(236,72,153,0.2), transparent)" }} />
      </div>

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xs uppercase tracking-widest mb-1"
          style={{ color: "rgba(255,255,255,0.4)", fontFamily: "monospace" }}
        >
          {greeting}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl md:text-4xl font-bold text-white tracking-tight"
        >
          Welcome back,{" "}
          <span style={{ background: "linear-gradient(90deg, #a78bfa, #f472b6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            {name.split(" ")[0]}
          </span>
        </motion.h1>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="relative z-10 flex items-center gap-4 flex-wrap"
      >
        <div className="flex items-center gap-2 rounded-full px-4 py-2" style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)" }}>
          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
            <Flame className="w-4 h-4" style={{ color: "#fb923c" }} />
          </motion.div>
          <span className="font-bold text-sm" style={{ color: "#fdba74" }}>{streak}</span>
          <span className="text-xs" style={{ color: "rgba(253,186,116,0.6)" }}>day streak</span>
        </div>

        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 + i * 0.07, type: "spring", stiffness: 300 }}>
              <Star className="w-3.5 h-3.5" style={{ color: i < 3 ? "#facc15" : "rgba(255,255,255,0.15)", fill: i < 3 ? "#facc15" : "none" }} />
            </motion.div>
          ))}
          <span className="text-xs ml-1" style={{ color: "rgba(255,255,255,0.3)" }}>Level 3</span>
        </div>
      </motion.div>
    </article>
  );
}