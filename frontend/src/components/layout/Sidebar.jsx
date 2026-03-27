import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  CheckSquare,
  Calendar,
  Timer,
  Wallet,
  Bot,
  MessageSquare,
  Zap,
  ChevronLeft,
  GraduationCap,
  Sparkles,
  Users,
} from "lucide-react";
import useStore from "../../store/useStore";

const LINKS = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard", color: "#7c8aff", glow: "rgba(124,138,255,0.3)" },
  { to: "/tasks", icon: CheckSquare, label: "Tasks", color: "#23d18b", glow: "rgba(35,209,139,0.3)" },
  { to: "/calendar", icon: Calendar, label: "Calendar", color: "#38bdf8", glow: "rgba(56,189,248,0.3)" },
  { to: "/time", icon: Timer, label: "Time Tracking", color: "#a78bfa", glow: "rgba(167,139,250,0.3)" },
  { to: "/finance", icon: Wallet, label: "Finance", color: "#ffb547", glow: "rgba(255,181,71,0.3)" },
  { to: "/ai", icon: Bot, label: "AI Assistant", color: "#ff85a1", glow: "rgba(255,133,161,0.3)" },
  { to: "/groq", icon: MessageSquare, label: "Groq AI", color: "#4285f4", glow: "rgba(66,133,244,0.3)" },
];

const TEAM = [
  { name: "Mitrasen Yadav", init: "MY", color: "#6c72ff" },
  { name: "Ashish Garg", init: "AG", color: "#23d18b" },
  { name: "Anshul Thakur", init: "AT", color: "#a78bfa" },
];

export default function Sidebar() {
  const tasks = useStore((state) => state.tasks);
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const incomplete = tasks.filter((task) => task.status === "incomplete").length;

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 248 }}
      transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
      className="relative flex flex-shrink-0 flex-col"
      style={{
        background: "var(--bg-surface)",
        borderRight: "1px solid var(--border)",
        overflow: "hidden",
        zIndex: 50,
      }}
    >
      <div
        style={{
          height: 64,
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "0 14px",
          flexShrink: 0,
          borderBottom: "1px solid var(--border)",
        }}
      >
        <motion.div
          whileHover={{ scale: 1.08, rotate: 5 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          style={{
            width: 34,
            height: 34,
            borderRadius: 11,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            background: "linear-gradient(135deg,var(--accent),#8b5cf6)",
            boxShadow: "0 0 18px var(--accent-glow)",
          }}
        >
          <Zap style={{ width: 16, height: 16, color: "white" }} />
        </motion.div>

        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.18 }}
              style={{ minWidth: 0 }}
            >
              <p
                style={{
                  fontWeight: 900,
                  fontSize: 15,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                  color: "var(--text-primary)",
                }}
              >
                ESSENCE
              </p>
              <p
                style={{
                  fontSize: 8.5,
                  fontWeight: 800,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  background: "linear-gradient(90deg,var(--accent),var(--green))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                MyLifeMyChoice
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <nav
        style={{
          flex: 1,
          padding: "8px 8px",
          display: "flex",
          flexDirection: "column",
          gap: 2,
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        {LINKS.map(({ to, icon: Icon, label, color, glow }) => {
          const isActive = location.pathname === to;
          return (
            <NavLink key={to} to={to} title={collapsed ? label : undefined} style={{ textDecoration: "none" }}>
              <motion.div
                whileHover={{ x: 4, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "9px 10px",
                  borderRadius: 12,
                  background: isActive ? `${color}18` : "transparent",
                  border: `1px solid ${isActive ? color + "35" : "transparent"}`,
                  cursor: "pointer",
                  position: "relative",
                  transition: "background 0.15s ease, border-color 0.15s ease",
                  boxShadow: isActive ? `0 0 20px ${glow}` : "none",
                }}
                onMouseEnter={(event) => {
                  if (!isActive) {
                    event.currentTarget.style.background = `${color}08`;
                    event.currentTarget.style.boxShadow = `0 0 12px ${glow}`;
                  }
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.background = isActive ? `${color}18` : "transparent";
                  event.currentTarget.style.boxShadow = isActive ? `0 0 20px ${glow}` : "none";
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-bar"
                    style={{
                      position: "absolute",
                      left: 0,
                      top: "20%",
                      bottom: "20%",
                      width: 3,
                      borderRadius: "0 3px 3px 0",
                      background: color,
                      boxShadow: `0 0 12px ${glow}`,
                    }}
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  />
                )}

                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  animate={isActive ? { scale: [1, 1.15, 1] } : {}}
                  transition={isActive ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : {}}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 9,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    background: isActive ? `linear-gradient(135deg, ${color}, ${color}80)` : "transparent",
                    boxShadow: isActive ? `0 0 16px ${glow}, inset 0 0 8px ${glow}` : "none",
                    transition: "background 0.15s ease, box-shadow 0.15s ease",
                  }}
                >
                  <Icon
                    style={{
                      width: 15,
                      height: 15,
                      color: isActive ? "#ffffff" : color,
                      flexShrink: 0,
                      filter: isActive ? `drop-shadow(0 0 4px ${glow})` : "none",
                      transition: "all 0.15s ease",
                    }}
                  />
                </motion.div>

                <AnimatePresence>
                  {!collapsed && (
                    <motion.div
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.15 }}
                      style={{ display: "flex", alignItems: "center", flex: 1, gap: 6, minWidth: 0 }}
                    >
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: isActive ? 700 : 500,
                          color: isActive ? color : "var(--text-secondary)",
                          flex: 1,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          textShadow: isActive ? `0 0 8px ${glow}40` : "none",
                          transition: "all 0.15s ease",
                        }}
                      >
                        {label}
                      </span>
                      {to === "/tasks" && incomplete > 0 && (
                        <motion.span
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: "spring", stiffness: 500, damping: 25 }}
                          style={{
                            fontSize: 10,
                            fontWeight: 900,
                            padding: "1px 6px",
                            borderRadius: 20,
                            flexShrink: 0,
                            background: `linear-gradient(135deg, ${color}, ${color}80)`,
                            color: "white",
                            border: `1px solid ${color}60`,
                            boxShadow: `0 0 12px ${glow}`,
                          }}
                        >
                          {incomplete}
                        </motion.span>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </NavLink>
          );
        })}
      </nav>

      <AnimatePresence>
        {!collapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ padding: "8px 10px", borderTop: "1px solid var(--border)" }}>
            <motion.div
              whileHover={{ y: -1 }}
              style={{
                borderRadius: 18,
                padding: "12px",
                background: "linear-gradient(180deg, rgba(8,18,21,0.98), rgba(12,22,18,0.94))",
                border: "1px solid rgba(35,209,139,0.16)",
                boxShadow: "0 12px 28px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.03)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 10,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "linear-gradient(135deg, rgba(35,209,139,0.16), rgba(108,126,255,0.16))",
                      border: "1px solid rgba(35,209,139,0.18)",
                      boxShadow: "0 0 18px rgba(35,209,139,0.12)",
                      flexShrink: 0,
                    }}
                  >
                    <GraduationCap style={{ width: 14, height: 14, color: "var(--green)" }} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p
                      style={{
                        fontSize: 10,
                        fontWeight: 900,
                        textTransform: "uppercase",
                        letterSpacing: "0.18em",
                        color: "var(--text-secondary)",
                      }}
                    >
                      NIT Hamirpur
                    </p>
                    <p style={{ fontSize: 10, color: "var(--text-muted)", whiteSpace: "nowrap" }}>
                      Group Project Team
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "4px 8px",
                    borderRadius: 999,
                    background: "rgba(108,126,255,0.08)",
                    border: "1px solid rgba(108,126,255,0.16)",
                    flexShrink: 0,
                  }}
                >
                  <Users style={{ width: 11, height: 11, color: "var(--accent-light)" }} />
                  <span style={{ fontSize: 10, fontWeight: 700, color: "var(--text-secondary)" }}>{TEAM.length}</span>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {TEAM.map((member) => (
                  <motion.div
                    key={member.name}
                    whileHover={{ x: 2 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 9,
                      padding: "7px 8px",
                      borderRadius: 12,
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.04)",
                    }}
                  >
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 8,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        background: `linear-gradient(135deg, ${member.color}22, rgba(255,255,255,0.02))`,
                        border: `1px solid ${member.color}40`,
                        boxShadow: `0 0 12px ${member.color}26`,
                      }}
                    >
                      <span style={{ fontSize: 9, fontWeight: 900, color: member.color }}>{member.init}</span>
                    </div>

                    <span
                      style={{
                        flex: 1,
                        fontSize: 11.5,
                        fontWeight: 600,
                        color: "var(--text-secondary)",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {member.name}
                    </span>

                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: 999,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: `${member.color}14`,
                        border: `1px solid ${member.color}2e`,
                        flexShrink: 0,
                      }}
                    >
                      <Sparkles style={{ width: 10, height: 10, color: member.color }} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setCollapsed(!collapsed)}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.9 }}
        style={{
          position: "absolute",
          top: 16,
          right: -12,
          width: 24,
          height: 24,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--bg-elevated)",
          border: "1px solid var(--border)",
          boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
          cursor: "pointer",
          zIndex: 60,
        }}
      >
        <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronLeft style={{ width: 12, height: 12, color: "var(--text-muted)" }} />
        </motion.div>
      </motion.button>
    </motion.aside>
  );
}
