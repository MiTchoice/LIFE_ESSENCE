import React, { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  RefreshCw,
  X,
  Calendar as CalendarIcon,
  CalendarDays,
  Clock,
} from "lucide-react";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  isSameMonth,
  addMonths,
  subMonths,
  startOfWeek,
  endOfWeek,
  isToday,
} from "date-fns";
import { calendarApi } from "../api";
import useStore from "../store/useStore";

const PALETTE = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#f97316", "#ec4899"];
const SELECTED_BG = "rgba(99,102,241,0.08)";
const OFF_MONTH_BG = "rgba(0,0,0,0.06)";
const getDayKey = (date) => format(date, "yyyy-MM-dd");

function EventModal({ onClose, onSave, prefillDate }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    color: "#6366f1",
    startDate: prefillDate ? format(prefillDate, "yyyy-MM-dd'T'HH:mm") : "",
    endDate: "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    if (!form.title.trim()) {
      setError("Title is required");
      return;
    }
    if (!form.startDate) {
      setError("Start date is required");
      return;
    }

    setSaving(true);
    setError("");
    try {
      await onSave({
        ...form,
        startDate: new Date(form.startDate).toISOString(),
        endDate: new Date(form.endDate || form.startDate).toISOString(),
      });
    } catch {
      setError("Failed to save. Try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(8px)" }}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 20 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="w-full max-w-md overflow-hidden rounded-2xl"
        style={{
          background: "var(--bg-elevated)",
          border: "1px solid var(--border)",
          boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
        }}
      >
        <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="flex items-center gap-3">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-xl"
              style={{ background: "rgba(6,182,212,0.12)", border: "1px solid rgba(6,182,212,0.3)" }}
            >
              <CalendarDays className="h-4 w-4 text-cyan-400" />
            </div>
            <p className="font-bold" style={{ color: "var(--text-primary)" }}>
              New Calendar Event
            </p>
          </div>
          <button onClick={onClose} className="btn-ghost p-1.5" type="button">
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4 p-6">
          {error && (
            <div
              className="rounded-xl px-4 py-3 text-sm font-medium"
              style={{
                background: "rgba(239,68,68,0.1)",
                border: "1px solid rgba(239,68,68,0.2)",
                color: "#fca5a5",
              }}
            >
              {error}
            </div>
          )}

          <div>
            <label className="label">Event Title *</label>
            <input
              className="input"
              placeholder="Meeting, deadline, reminder..."
              autoFocus
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
            />
          </div>

          <div>
            <label className="label">Description</label>
            <textarea
              className="input resize-none"
              rows={2}
              placeholder="Optional notes..."
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Start *</label>
              <input
                type="datetime-local"
                className="input"
                value={form.startDate}
                onChange={(event) => setForm({ ...form, startDate: event.target.value })}
              />
            </div>
            <div>
              <label className="label">End</label>
              <input
                type="datetime-local"
                className="input"
                value={form.endDate}
                onChange={(event) => setForm({ ...form, endDate: event.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="label">Colour</label>
            <div className="mt-1 flex gap-2.5">
              {PALETTE.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setForm({ ...form, color })}
                  className="h-7 w-7 rounded-full transition-all duration-150 hover:scale-110"
                  style={{
                    backgroundColor: color,
                    transform: form.color === color ? "scale(1.25)" : undefined,
                    boxShadow:
                      form.color === color
                        ? `0 0 12px ${color}80, 0 0 0 2px white, 0 0 0 3px ${color}`
                        : "none",
                  }}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center">
              {saving ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : (
                "Create Event"
              )}
            </button>
            <button type="button" onClick={onClose} className="btn-outline flex-1 justify-center">
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

export default function Calendar() {
  const { addToast } = useStore();
  const [events, setEvents] = useState([]);
  const [curr, setCurr] = useState(new Date());
  const [showForm, setShowForm] = useState(false);
  const [prefill, setPrefill] = useState(null);
  const [selected, setSelected] = useState(null);
  const [syncing, setSyncing] = useState(false);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [loadError, setLoadError] = useState("");

  const load = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setLoadingEvents(true);
    try {
      const response = await calendarApi.getAll();
      setEvents(response.data || []);
      setLoadError("");
    } catch {
      setEvents([]);
      setLoadError("Couldn't load your calendar right now.");
    } finally {
      if (!silent) setLoadingEvents(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const days = useMemo(
    () => eachDayOfInterval({ start: startOfWeek(startOfMonth(curr)), end: endOfWeek(endOfMonth(curr)) }),
    [curr]
  );

  const eventsWithDates = useMemo(
    () => events.map((event) => ({ ...event, startDateObj: new Date(event.startDate) })),
    [events]
  );

  const eventsByDay = useMemo(() => {
    const grouped = new Map();
    for (const event of eventsWithDates) {
      const key = getDayKey(event.startDateObj);
      const list = grouped.get(key);
      if (list) list.push(event);
      else grouped.set(key, [event]);
    }
    for (const list of grouped.values()) {
      list.sort((a, b) => a.startDateObj - b.startDateObj);
    }
    return grouped;
  }, [eventsWithDates]);

  const forDay = useCallback((day) => eventsByDay.get(getDayKey(day)) || [], [eventsByDay]);

  const selectedEvents = useMemo(() => (selected ? forDay(selected) : []), [selected, forDay]);
  const monthEvents = useMemo(
    () => eventsWithDates.filter((event) => isSameMonth(event.startDateObj, curr)),
    [curr, eventsWithDates]
  );

  const handleSave = async (data) => {
    try {
      await calendarApi.create(data);
      setShowForm(false);
      setPrefill(null);
      addToast("Event created!");
      await load({ silent: true });
    } catch (error) {
      addToast("Failed to create event", "error");
      throw error;
    }
  };

  const handleDelete = async (id) => {
    try {
      await calendarApi.remove(id);
      addToast("Event deleted", "error");
      await load({ silent: true });
    } catch {
      addToast("Failed to delete event", "error");
    }
  };

  const handleSync = async () => {
    setSyncing(true);
    try {
      const response = await calendarApi.syncTasks();
      addToast(response.synced ? `Synced ${response.synced} tasks` : "Everything is already synced");
      await load({ silent: true });
    } catch {
      addToast("Sync failed", "error");
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="space-y-5">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "20px 24px",
          borderRadius: 18,
          background: "linear-gradient(135deg, var(--accent-glow), transparent)",
          border: "1px solid var(--border-glow)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -30,
            right: -30,
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: "radial-gradient(circle, var(--accent-glow), transparent)",
            filter: "blur(30px)",
          }}
        />
        <motion.div
          animate={{ y: [0, -6, 0], boxShadow: ["0 0 20px var(--accent-glow)", "0 0 40px var(--accent-glow)", "0 0 20px var(--accent-glow)"] }}
          transition={{ duration: 5, repeat: Infinity }}
          style={{
            width: 64,
            height: 64,
            borderRadius: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, var(--accent), var(--accent-light))",
            boxShadow: "0 0 40px var(--accent-glow)",
            flexShrink: 0,
            zIndex: 1,
          }}
        >
          <CalendarIcon style={{ width: 32, height: 32, color: "white" }} />
        </motion.div>
        <div style={{ zIndex: 1 }}>
          <p
            style={{
              fontSize: 12,
              color: "var(--accent)",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            Event Planning
          </p>
          <h1
            style={{
              fontSize: 28,
              fontWeight: 900,
              color: "var(--text-primary)",
              letterSpacing: "-0.02em",
              margin: "4px 0 0 0",
            }}
          >
            Calendar
          </h1>
          <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>
            {monthEvents.length} events in {format(curr, "MMMM yyyy")}
          </p>
        </div>
      </motion.div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div />
        <div className="flex gap-2">
          <button onClick={handleSync} disabled={syncing || loadingEvents} className="btn-outline">
            <RefreshCw className={`h-4 w-4 ${syncing ? "animate-spin" : ""}`} /> Sync Tasks
          </button>
          <button
            onClick={() => {
              setPrefill(null);
              setShowForm(true);
            }}
            className="btn-primary"
          >
            <Plus className="h-4 w-4" /> Add Event
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button onClick={() => setCurr(subMonths(curr, 1))} className="btn-ghost rounded-xl p-2">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button onClick={() => setCurr(new Date())} className="btn-outline px-4 py-2 text-sm">
          Today
        </button>
        <button onClick={() => setCurr(addMonths(curr, 1))} className="btn-ghost rounded-xl p-2">
          <ChevronRight className="h-4 w-4" />
        </button>
        <span className="ml-2 font-bold" style={{ color: "var(--text-primary)" }}>
          {format(curr, "MMMM yyyy")}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="card overflow-hidden xl:col-span-2">
          {loadingEvents ? (
            <div className="flex min-h-[520px] items-center justify-center text-sm" style={{ color: "var(--text-muted)" }}>
              Loading calendar...
            </div>
          ) : loadError ? (
            <div className="flex min-h-[520px] flex-col items-center justify-center gap-3 px-6 text-center">
              <p style={{ color: "var(--text-primary)", fontWeight: 700 }}>Calendar could not be loaded</p>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                {loadError}
              </p>
              <button onClick={() => load()} className="btn-outline">
                <RefreshCw className="h-4 w-4" /> Retry
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-7" style={{ borderBottom: "1px solid var(--border)" }}>
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((dayLabel) => (
                  <div
                    key={dayLabel}
                    className="py-3 text-center text-xs font-bold uppercase tracking-widest"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {dayLabel}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7">
                {days.map((day) => {
                  const dayEvents = forDay(day);
                  const today = isToday(day);
                  const inMonth = isSameMonth(day, curr);
                  const isSelected = Boolean(selected && isSameDay(day, selected));
                  return (
                    <div
                      key={day.toISOString()}
                      onClick={() => setSelected(isSelected ? null : day)}
                      onDoubleClick={() => {
                        setPrefill(day);
                        setShowForm(true);
                      }}
                      className="group relative min-h-[88px] cursor-pointer p-1.5 transition-colors"
                      style={{
                        borderBottom: "1px solid var(--border)",
                        borderRight: "1px solid var(--border)",
                        background: isSelected ? SELECTED_BG : inMonth ? "transparent" : OFF_MONTH_BG,
                        outline: isSelected ? "1px solid rgba(99,102,241,0.3)" : "none",
                        outlineOffset: "-1px",
                      }}
                      onMouseEnter={(event) => {
                        if (!isSelected) event.currentTarget.style.background = "var(--bg-elevated)";
                      }}
                      onMouseLeave={(event) => {
                        event.currentTarget.style.background = isSelected ? SELECTED_BG : inMonth ? "transparent" : OFF_MONTH_BG;
                      }}
                    >
                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          setPrefill(day);
                          setShowForm(true);
                        }}
                        className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-md text-xs font-bold opacity-0 transition-opacity group-hover:opacity-100"
                        style={{ background: "rgba(99,102,241,0.2)", color: "#818cf8" }}
                        type="button"
                        aria-label={`Add event on ${format(day, "MMMM d, yyyy")}`}
                      >
                        +
                      </button>

                      <div
                        className="mb-1 flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold"
                        style={
                          today
                            ? {
                                background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                                color: "white",
                                boxShadow: "0 0 12px rgba(99,102,241,0.5)",
                              }
                            : { color: inMonth ? "var(--text-primary)" : "var(--text-muted)" }
                        }
                      >
                        {format(day, "d")}
                      </div>

                      <div className="space-y-0.5">
                        {dayEvents.slice(0, 3).map((event) => (
                          <div
                            key={event._id}
                            className="truncate rounded-md px-1.5 py-0.5 text-[10px] font-semibold leading-tight text-white"
                            style={{ backgroundColor: event.color || "#6366f1" }}
                          >
                            {event.title}
                          </div>
                        ))}
                        {dayEvents.length > 3 && (
                          <div className="pl-1 text-[10px]" style={{ color: "var(--text-muted)" }}>
                            +{dayEvents.length - 3}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="py-2 text-center text-[11px]" style={{ color: "var(--text-muted)" }}>
                Double-click any day to add an event
              </p>
            </>
          )}
        </div>

        <div className="card flex flex-col gap-4 p-5">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-cyan-400" />
              <p className="section-title">{selected ? format(selected, "MMM d, yyyy") : "Click a day"}</p>
            </div>

            {!selected ? (
              <p className="py-6 text-center text-sm" style={{ color: "var(--text-muted)" }}>
                Select a day to view or add events
              </p>
            ) : selectedEvents.length === 0 ? (
              <div className="py-6 text-center">
                <p className="mb-3 text-sm" style={{ color: "var(--text-muted)" }}>
                  No events this day
                </p>
                <button
                  onClick={() => {
                    setPrefill(selected);
                    setShowForm(true);
                  }}
                  className="btn-primary mx-auto text-xs py-1.5"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Event
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <AnimatePresence>
                  {selectedEvents.map((event) => (
                    <motion.div
                      key={event._id}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      className="group rounded-xl p-3"
                      style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)" }}
                    >
                      <div className="flex items-start gap-2.5">
                        <div
                          className="mt-1.5 h-2.5 w-2.5 flex-shrink-0 rounded-full"
                          style={{ backgroundColor: event.color, boxShadow: `0 0 8px ${event.color}60` }}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold leading-tight" style={{ color: "var(--text-primary)" }}>
                            {event.title}
                          </p>
                          {event.description && (
                            <p className="mt-0.5 text-xs" style={{ color: "var(--text-muted)" }}>
                              {event.description}
                            </p>
                          )}
                          <div className="mt-1 flex items-center gap-1">
                            <Clock className="h-3 w-3" style={{ color: "var(--text-muted)" }} />
                            <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                              {format(event.startDateObj, "h:mm a")}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDelete(event._id)}
                          className="rounded-lg p-1 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-red-500/10 hover:text-red-300 text-red-400"
                          type="button"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>

          <div className="flex-1 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
              All Events - {format(curr, "MMM yyyy")} ({monthEvents.length})
            </p>
            <div className="max-h-56 space-y-1.5 overflow-y-auto">
              {monthEvents.length === 0 ? (
                <p className="py-4 text-center text-xs" style={{ color: "var(--text-muted)" }}>
                  No events this month
                </p>
              ) : (
                monthEvents.map((event) => (
                  <div
                    key={event._id}
                    className="group flex cursor-pointer items-center gap-2 rounded-lg px-1 py-1.5 transition-colors"
                    onClick={() => setSelected(event.startDateObj)}
                    onMouseEnter={(mouseEvent) => {
                      mouseEvent.currentTarget.style.background = "var(--bg-elevated)";
                    }}
                    onMouseLeave={(mouseEvent) => {
                      mouseEvent.currentTarget.style.background = "transparent";
                    }}
                  >
                    <div className="h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: event.color }} />
                    <span className="flex-1 truncate text-xs" style={{ color: "var(--text-secondary)" }}>
                      {event.title}
                    </span>
                    <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
                      {format(event.startDateObj, "MMM d")}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showForm && (
          <EventModal
            onClose={() => {
              setShowForm(false);
              setPrefill(null);
            }}
            onSave={handleSave}
            prefillDate={prefill}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
