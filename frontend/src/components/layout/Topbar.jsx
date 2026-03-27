import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  Calendar,
  CalendarDays,
  CheckSquare,
  ChevronDown,
  Circle,
  Clock3,
  Bot,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Monitor,
  Moon,
  Palette,
  Sparkles,
  Sun,
  Timer,
  Wallet,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import useStore from "../../store/useStore";
import { PDFExportButton } from "../ui/PDFExport";

const PAGE_META = {
  "/dashboard": { title: "Dashboard", Icon: LayoutDashboard },
  "/tasks": { title: "Task Manager", Icon: CheckSquare },
  "/calendar": { title: "Calendar", Icon: CalendarDays },
  "/time": { title: "Time Tracking", Icon: Timer },
  "/finance": { title: "Finance", Icon: Wallet },
  "/ai": { title: "AI Assistant", Icon: Bot },
  "/groq": { title: "Groq AI", Icon: MessageSquare },
};

const THEMES = [
  { id: "dark", Icon: Moon, label: "Dark", desc: "Deep space", color: "#6c7eff" },
  { id: "light", Icon: Sun, label: "Light", desc: "Clean and bright", color: "#5560f0" },
  { id: "midnight", Icon: Monitor, label: "Midnight", desc: "Pure AMOLED", color: "#b39dff" },
  { id: "purple", Icon: Sparkles, label: "Purple", desc: "Vibrant magic", color: "#d8b0ff" },
  { id: "green", Icon: Palette, label: "Green", desc: "Fresh and alive", color: "#10d981" },
  { id: "olive", Icon: Palette, label: "Olive", desc: "Earthy calm", color: "#84cc16" },
  { id: "pink", Icon: Palette, label: "Pink", desc: "Bold and radiant", color: "#ec4899" },
];

const DAY_FORMATTER = new Intl.DateTimeFormat("en-IN", { weekday: "long" });
const DATE_FORMATTER = new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short" });
const TIME_FORMATTER = new Intl.DateTimeFormat("en-IN", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

function ThemePicker() {
  const { theme, setTheme } = useStore();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const currentTheme = THEMES.find((item) => item.id === theme) || THEMES[0];

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <motion.button
        onClick={() => setOpen((value) => !value)}
        whileTap={{ scale: 0.95 }}
        className="btn-ghost"
        style={{ gap: 6, paddingLeft: 10, paddingRight: 10, fontSize: 12 }}
      >
        <div style={{ position: "relative", width: 14, height: 14 }}>
          <currentTheme.Icon style={{ width: 14, height: 14 }} />
          <div
            style={{
              position: "absolute",
              bottom: -1,
              right: -1,
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: currentTheme.color,
              boxShadow: `0 0 6px ${currentTheme.color}`,
            }}
          />
        </div>
        <span style={{ fontWeight: 700 }}>{currentTheme.label}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }}>
          <ChevronDown style={{ width: 12, height: 12 }} />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <div style={{ position: "fixed", inset: 0, zIndex: 40 }} onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -6 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
              style={{
                position: "absolute",
                right: 0,
                top: "calc(100% + 8px)",
                width: 220,
                borderRadius: 14,
                overflow: "hidden",
                zIndex: 9999,
                background: "var(--bg-elevated)",
                border: "2px solid var(--border-strong)",
                boxShadow: "0 16px 48px rgba(0,0,0,0.4), 0 0 40px var(--accent-glow)",
              }}
            >
              {THEMES.map(({ id, Icon, label, desc, color }) => {
                const isActive = theme === id;
                return (
                  <motion.button
                    key={id}
                    onClick={() => {
                      setTheme(id);
                      setOpen(false);
                    }}
                    whileHover={{ x: 4 }}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "12px 14px",
                      textAlign: "left",
                      cursor: "pointer",
                      border: "none",
                      background: isActive ? `${color}15` : "transparent",
                      borderLeft: isActive ? `3px solid ${color}` : "3px solid transparent",
                      transition: "all 0.2s",
                    }}
                  >
                    <div style={{ position: "relative", width: 18, height: 18, flexShrink: 0 }}>
                      <div
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: "50%",
                          background: color,
                          boxShadow: `0 0 12px ${color}`,
                          opacity: 0.3,
                        }}
                      />
                      <Icon
                        style={{
                          width: 14,
                          height: 14,
                          color,
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                        }}
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <p
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: isActive ? color : "var(--text-primary)",
                          lineHeight: 1.2,
                        }}
                      >
                        {label}
                      </p>
                      <p style={{ fontSize: 10, color: "var(--text-muted)", lineHeight: 1.2 }}>{desc}</p>
                    </div>
                    {isActive && (
                      <div
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          background: color,
                          flexShrink: 0,
                          boxShadow: `0 0 8px ${color}`,
                        }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Topbar() {
  const { activeTimer, user, logout } = useStore();
  const [now, setNow] = useState(() => new Date());
  const location = useLocation();
  const navigate = useNavigate();
  const currentPage = PAGE_META[location.pathname] || { title: "ESSENCE", Icon: Sparkles };
  const PageIcon = currentPage.Icon;
  const initials = user?.name?.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase() || "U";
  const hour = now.getHours();
  const greeting = hour < 12 ? "Morning" : hour < 17 ? "Afternoon" : "Evening";
  const timeLabel = TIME_FORMATTER.format(now);
  const dayLabel = DAY_FORMATTER.format(now);
  const dateLabel = DATE_FORMATTER.format(now);

  useEffect(() => {
    const timerId = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timerId);
  }, []);

  return (
    <header
      style={{
        height: 62,
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        gap: 12,
        background: "var(--bg-surface)",
        borderBottom: "1px solid var(--border)",
        backdropFilter: "blur(20px)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 11,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
            flexShrink: 0,
          }}
        >
          <PageIcon style={{ width: 16, height: 16, color: "var(--accent-light)" }} />
        </div>
        <div style={{ minWidth: 0 }}>
          <p
            style={{
              fontWeight: 800,
              fontSize: 14,
              color: "var(--text-primary)",
              lineHeight: 1.2,
              letterSpacing: "-0.01em",
            }}
          >
            {currentPage.title}
          </p>
          <p className="truncate" style={{ fontSize: 11, color: "var(--text-muted)", lineHeight: 1.2 }}>
            Good {greeting}, {user?.name?.split(" ")[0]}
          </p>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <AnimatePresence>
          {activeTimer && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "6px 12px",
                borderRadius: 10,
                background: "rgba(35,209,139,0.1)",
                border: "1px solid rgba(35,209,139,0.25)",
                marginRight: 4,
              }}
            >
              <Circle
                style={{
                  width: 8,
                  height: 8,
                  fill: "var(--green)",
                  color: "var(--green)",
                  animation: "glow-pulse 2s infinite",
                }}
              />
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "var(--green)",
                  maxWidth: 120,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {activeTimer.taskTitle}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <ThemePicker />
        <PDFExportButton />

        <motion.div
          className="hidden md:flex"
          whileHover={{ y: -1 }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "7px 10px",
            borderRadius: 14,
            background: "linear-gradient(180deg, rgba(15,20,32,0.96), rgba(10,15,26,0.94))",
            border: "1px solid var(--border-strong)",
            boxShadow: "0 10px 28px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.03)",
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, rgba(16,217,129,0.16), rgba(108,126,255,0.16))",
              border: "1px solid rgba(108,126,255,0.22)",
              boxShadow: "0 0 18px rgba(108,126,255,0.14)",
              flexShrink: 0,
            }}
          >
            <Clock3 style={{ width: 16, height: 16, color: "var(--accent-light)" }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <p
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: "var(--text-primary)",
                fontFamily: "JetBrains Mono, monospace",
                fontVariantNumeric: "tabular-nums",
                letterSpacing: "0.05em",
                lineHeight: 1,
              }}
            >
              {timeLabel}
            </p>

            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  padding: "3px 7px",
                  borderRadius: 999,
                  background: "rgba(35,209,139,0.08)",
                  border: "1px solid rgba(35,209,139,0.16)",
                }}
              >
                <CalendarDays style={{ width: 10, height: 10, color: "var(--green)" }} />
                <span style={{ fontSize: 10, fontWeight: 700, color: "var(--text-secondary)", whiteSpace: "nowrap" }}>
                  {dayLabel}
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  padding: "3px 7px",
                  borderRadius: 999,
                  background: "rgba(108,126,255,0.08)",
                  border: "1px solid rgba(108,126,255,0.16)",
                }}
              >
                <Calendar style={{ width: 10, height: 10, color: "var(--accent-light)" }} />
                <span style={{ fontSize: 10, fontWeight: 700, color: "var(--text-secondary)", whiteSpace: "nowrap" }}>
                  {dateLabel}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.button className="btn-icon" whileTap={{ scale: 0.9 }} title="Notifications" aria-label="Notifications">
          <Bell style={{ width: 16, height: 16 }} />
        </motion.button>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            paddingLeft: 12,
            marginLeft: 4,
            borderLeft: "1px solid var(--border)",
          }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            style={{
              width: 34,
              height: 34,
              borderRadius: 11,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 900,
              color: "white",
              flexShrink: 0,
              background: "linear-gradient(135deg,var(--accent),#8b5cf6)",
              boxShadow: "0 0 14px var(--accent-glow)",
            }}
          >
            {initials}
          </motion.div>
          <div className="hidden sm:block">
            <p
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "var(--text-primary)",
                lineHeight: 1.2,
                maxWidth: 96,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {user?.name}
            </p>
            <p
              style={{
                fontSize: 10,
                color: "var(--text-muted)",
                lineHeight: 1.2,
                maxWidth: 96,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {user?.email}
            </p>
          </div>
          <motion.button
            onClick={() => {
              logout();
              navigate("/auth");
            }}
            title="Sign out"
            className="btn-icon"
            whileTap={{ scale: 0.9 }}
            style={{ color: "var(--text-muted)" }}
            onMouseEnter={(event) => {
              event.currentTarget.style.color = "var(--red)";
              event.currentTarget.style.background = "rgba(255,95,126,0.1)";
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.color = "var(--text-muted)";
              event.currentTarget.style.background = "transparent";
            }}
          >
            <LogOut style={{ width: 14, height: 14 }} />
          </motion.button>
        </div>
      </div>
    </header>
  );
}
