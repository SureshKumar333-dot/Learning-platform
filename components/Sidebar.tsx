"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, BookOpen, Trophy, BarChart3, Settings, ChevronLeft, Zap, User } from "lucide-react";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "courses", label: "My Courses", icon: BookOpen },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.nav
      animate={{ width: collapsed ? 72 : 220 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="relative hidden md:flex flex-col border-r h-full overflow-hidden shrink-0"
      style={{ background: "#0d0d0f", borderColor: "rgba(255,255,255,0.05)" }}
    >
      <div className="flex items-center gap-3 px-4 py-5 border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: "linear-gradient(135deg, #8b5cf6, #6366f1)" }}>
          <Zap className="w-4 h-4 text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="font-bold text-white text-sm tracking-tight whitespace-nowrap" style={{ fontFamily: "monospace" }}>
              NEXLEARN
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="flex-1 flex flex-col gap-1 p-3 mt-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button key={item.id} onClick={() => setActive(item.id)}
              className="relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-left w-full group">
              {isActive && (
                <motion.div layoutId="sidebar-highlight" className="absolute inset-0 rounded-lg"
                  style={{ background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.2)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }} />
              )}
              <Icon className="w-4 h-4 shrink-0 relative z-10 transition-colors"
                style={{ color: isActive ? "#a78bfa" : "rgba(255,255,255,0.4)" }} />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="text-sm relative z-10 whitespace-nowrap"
                    style={{ color: isActive ? "white" : "rgba(255,255,255,0.5)" }}>
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>

      <div className="p-3 border-t flex flex-col gap-2" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
            style={{ background: "linear-gradient(135deg, #f472b6, #a78bfa)" }}>
            <User className="w-3.5 h-3.5 text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col min-w-0">
                <span className="text-xs font-medium truncate" style={{ color: "rgba(255,255,255,0.8)" }}>Alex Chen</span>
                <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.3)" }}>Pro Member</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center w-full py-2 rounded-lg transition-colors"
          style={{ color: "rgba(255,255,255,0.3)" }}>
          <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 25 }}>
            <ChevronLeft className="w-4 h-4" />
          </motion.div>
        </button>
      </div>
    </motion.nav>
  );
}

export function BottomNav() {
  const [active, setActive] = useState("dashboard");
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t px-2 py-2"
      style={{ background: "rgba(13,13,15,0.95)", borderColor: "rgba(255,255,255,0.05)", backdropFilter: "blur(12px)" }}>
      <div className="flex justify-around">
        {navItems.slice(0, 4).map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button key={item.id} onClick={() => setActive(item.id)}
              className="relative flex flex-col items-center gap-1 p-2 rounded-xl flex-1">
              {isActive && (
                <motion.div layoutId="bottom-highlight" className="absolute inset-0 rounded-xl"
                  style={{ background: "rgba(139,92,246,0.15)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }} />
              )}
              <Icon className="w-5 h-5 relative z-10" style={{ color: isActive ? "#a78bfa" : "rgba(255,255,255,0.3)" }} />
              <span className="text-[10px] relative z-10" style={{ color: isActive ? "#a78bfa" : "rgba(255,255,255,0.3)" }}>
                {item.label.split(" ")[0]}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}