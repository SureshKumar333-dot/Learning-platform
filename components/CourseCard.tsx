"use client";

import { motion } from "framer-motion";
import { Course } from "@/types";
import { ProgressBar } from "./ProgressBar";
import { DynamicIcon } from "./DynamicIcon";
import { ArrowUpRight } from "lucide-react";

interface CourseCardProps {
  course: Course;
  index: number;
  colorIndex: number;
}

const schemes = [
  { iconBg: "rgba(139,92,246,0.15)", iconColor: "#a78bfa", progressColor: "violet", borderHover: "rgba(139,92,246,0.4)" },
  { iconBg: "rgba(236,72,153,0.15)", iconColor: "#f472b6", progressColor: "pink", borderHover: "rgba(236,72,153,0.4)" },
  { iconBg: "rgba(16,185,129,0.15)", iconColor: "#34d399", progressColor: "emerald", borderHover: "rgba(16,185,129,0.4)" },
  { iconBg: "rgba(245,158,11,0.15)", iconColor: "#fbbf24", progressColor: "amber", borderHover: "rgba(245,158,11,0.4)" },
];

export function CourseCard({ course, index, colorIndex }: CourseCardProps) {
  const scheme = schemes[colorIndex % schemes.length];

  return (
    <motion.article
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative rounded-2xl border border-white/5 p-5 flex flex-col gap-4 cursor-pointer hover:border-white/10 transition-colors duration-300"
      style={{ background: "#0f0f12" }}
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "linear-gradient(135deg, rgba(139,92,246,0.05), transparent)" }} />

      <div className="relative z-10 flex items-start justify-between">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: scheme.iconBg }}>
          <DynamicIcon name={course.icon_name} className="w-4 h-4" style={{ color: scheme.iconColor }} />
        </div>
        <div className="w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: "rgba(255,255,255,0.05)" }}>
          <ArrowUpRight className="w-3.5 h-3.5" style={{ color: "rgba(255,255,255,0.6)" }} />
        </div>
      </div>

      <div className="relative z-10 flex-1">
        <h3 className="text-white font-semibold text-sm leading-snug mb-1">{course.title}</h3>
        <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
          {course.progress >= 80 ? "Almost complete!" : course.progress >= 50 ? "Halfway there" : "Just getting started"}
        </p>
      </div>

      <div className="relative z-10 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>Progress</span>
          <span className="text-xs font-mono" style={{ color: "rgba(255,255,255,0.6)" }}>{course.progress}%</span>
        </div>
        <ProgressBar value={course.progress} color={scheme.progressColor} delay={index * 0.15} />
      </div>
    </motion.article>
  );
}