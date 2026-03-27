import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Send, User, Stars, Key, ExternalLink, Zap, Sparkles, Brain, Lightbulb } from "lucide-react";
import { aiApi } from "../api";
import useStore from "../store/useStore";

/* ── Typing dots ── */
function Dots() {
  return (
    <div className="flex items-center gap-1 py-0.5">
      {[0,1,2].map(i=>(
        <motion.span key={i} className="block w-2 h-2 rounded-full"
          style={{ backgroundColor:"#4285f4" }}
          animate={{ scale:[1,1.6,1], opacity:[0.3,1,0.3] }}
          transition={{ duration:0.8, repeat:Infinity, delay:i*0.18 }}/>
      ))}
    </div>
  );
}

/* ── Markdown renderer ── */
function Markdown({ text }) {
  if (!text) return null;
  return (
    <div className="space-y-1 text-sm leading-relaxed">
      {text.split("\n").map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-1.5"/>;
        if (line.startsWith("##")) return (
          <p key={i} className="font-black text-sm mt-3 mb-0.5" style={{ color:"var(--text-primary)", fontSize:14 }}>
            {line.replace(/^#+\s*/,"")}
          </p>
        );
        // Bold segments
        const parts = line.split(/(\*\*[^*]+\*\*)/g).map((p,j) =>
          p.startsWith("**") && p.endsWith("**")
            ? <strong key={j} style={{ color:"var(--text-primary)", fontWeight:800 }}>{p.slice(2,-2)}</strong>
            : <span key={j}>{p}</span>
        );
        // Numbered list
        if (/^\d+\./.test(line)) return (
          <div key={i} className="flex gap-2.5 items-start" style={{ color:"var(--text-secondary)" }}>
            <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black mt-0.5"
              style={{ background:"rgba(66,133,244,0.15)", color:"#4285f4", border:"1px solid rgba(66,133,244,0.3)" }}>
              {line.match(/^(\d+)\./)[1]}
            </span>
            <span>{parts.map((p,j)=>React.isValidElement(p)?p:<span key={j}>{typeof p==="string"?p.replace(/^\d+\.\s*/,""):p}</span>)}</span>
          </div>
        );
        // Bullet
        if (line.startsWith("• ") || line.startsWith("* ")) return (
          <div key={i} className="flex gap-2 items-start" style={{ color:"var(--text-secondary)" }}>
            <span className="w-1.5 h-1.5 rounded-full mt-1.5"
              style={{ background:"#4285f4", boxShadow:"0 0 4px rgba(66,133,244,0.3)", flexShrink: 0 }}/>
            <span>{parts.map((p,j)=>React.isValidElement(p)?p:<span key={j}>{typeof p==="string"?p.replace(/^[•*]\s*/,""):p}</span>)}</span>
          </div>
        );
        return <p key={i} style={{ color:"var(--text-secondary)" }}>{parts}</p>;
      })}
    </div>
  );
}

export default function GroqAI() {
  const { user, tasks } = useStore();
  const h = new Date().getHours();
  const greet = h<12?"morning":h<17?"afternoon":"evening";

  const [messages, setMessages] = useState([{
    role: "assistant",
    content: `Good ${greet}, **${user?.name?.split(" ")[0]||"there"}**! 🚀\n\nI'm **Groq · Llama 3.3 70B** — a powerful AI with **full access to your live data**.\n\nI'm **ultra-fast**, **100% free**, and I **remember our conversation**. Ask me anything!`,
    isWelcome: true,
  }]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [keyOk, setKeyOk] = useState(null); // null=unknown, true=ok, false=not set
  const endRef = useRef(null);
  const inRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [messages]);

  const send = async (txt) => {
    const text = (txt || input).trim();
    if (!text || sending) return;
    setMessages(m => [...m, { role: "user", content: text }]);
    setInput("");
    setSending(true);
    try {
      // Build history: skip welcome message (isWelcome:true) and only real exchanges
      const apiHistory = messages
        .filter(m => !m.isWelcome)
        .map(({ role, content }) => ({ role, content }));

      const r = await aiApi.groq(text, apiHistory);
      setKeyOk(true);
      setMessages(m => [...m, { role: "assistant", content: r.data?.reply || "No response. Please try again." }]);
    } catch (err) {
      const errMsg = err?.error || err?.message || "Unknown error";
      const isNoKey = errMsg.includes("GROQ_API_KEY") || errMsg.includes("your_groq_api_key_here");
      const isInvalidKey = errMsg.toLowerCase().includes("invalid") && errMsg.toLowerCase().includes("key");
      setKeyOk(isNoKey || isInvalidKey ? false : keyOk);
      setMessages(m => [...m, {
        role: "assistant",
        content: isNoKey
          ? "⚙️ **Groq API key not configured yet.**\n\n1. Go to **console.groq.com/keys** (100% free, no card)\n2. Click **Create API Key** → copy it\n3. Open `backend/.env`\n4. Set `GROQ_API_KEY=your_key_here`\n5. Restart the backend (START_BACKEND.bat)"
          : isInvalidKey
          ? "🔑 **Invalid Groq API key.** Check your key at console.groq.com/keys and update `GROQ_API_KEY` in `backend/.env`."
          : `⚠️ **Error:** ${errMsg}`
      }]);
    } finally {
      setSending(false);
      inRef.current?.focus();
    }
  };

  const quickPrompts = [
    { label:"Plan my day", icon:Lightbulb, q:"Based on my tasks and schedule, help me plan my day optimally.", color:"#818cf8" },
    { label:"Spending insights", icon:Zap, q:"Give me deep insights on my spending habits and how to improve.", color:"#fcd34d" },
    { label:"Beat procrastination", icon:Brain, q:"I keep procrastinating. Give me a concrete plan based on my current tasks.", color:"#f9a8d4" },
    { label:"Weekly strategy", icon:Sparkles, q:"Create a weekly strategy for me based on my pending tasks and deadlines.", color:"#86efac" },
    { label:"Focus tips", icon:Stars, q:"What specific focus techniques should I use given my productivity data?", color:"#67e8f9" },
  ];

  return (
    <div className="space-y-5 max-w-4xl">

      {/* 🎨 Premium Page Header with Theme-Aware Styling */}
      <motion.div initial={{ opacity:0, y:-12 }} animate={{ opacity:1, y:0 }} style={{ display:"flex", alignItems:"center", gap:16, padding:"20px 24px", borderRadius:18,
        background:"linear-gradient(135deg, var(--accent-glow), transparent)",
        border:"1px solid var(--border-glow)", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-30, right:-30, width:120, height:120, borderRadius:"50%",
          background:"radial-gradient(circle, var(--accent-glow), transparent)", filter:"blur(30px)" }}/>
        <motion.div animate={{ scale:[1, 1.1, 1], boxShadow:["0 0 20px var(--accent-glow)", "0 0 40px var(--accent-glow)", "0 0 20px var(--accent-glow)"] }} 
          transition={{ duration:3, repeat:Infinity }}
          style={{ width:64, height:64, borderRadius:16, display:"flex", alignItems:"center", justifyContent:"center",
            background:"linear-gradient(135deg, var(--accent), var(--accent-light))", boxShadow:"0 0 40px var(--accent-glow)",
            flexShrink:0, zIndex:1 }}>
          <Sparkles style={{ width:32, height:32, color:"white" }}/>
        </motion.div>
        <div style={{ zIndex:1 }}>
          <p style={{ fontSize:12, color:"var(--accent)", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.08em" }}>
            Ultra-Fast AI
          </p>
          <h1 style={{ fontSize:28, fontWeight:900, color:"var(--text-primary)", letterSpacing:"-0.02em", margin:"4px 0 0 0" }}>
            Groq AI
          </h1>
          <p style={{ fontSize:12, color:"var(--text-muted)", marginTop:4 }}>
            Powered by Llama 3.3 70B · 100% FREE
          </p>
        </div>
      </motion.div>

      {/* Setup banner — shown only when key not set */}
      {keyOk === false && (
        <motion.div initial={{ opacity:0, scale:0.97 }} animate={{ opacity:1, scale:1 }}
          className="card p-4 flex items-start gap-3"
          style={{ background:"rgba(245,158,11,0.06)", border:"1px solid rgba(245,158,11,0.3)" }}>
          <Key className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5"/>
          <div className="flex-1">
            <p className="text-sm font-bold text-amber-400 mb-1">One-time setup required</p>
            <p className="text-xs" style={{ color:"var(--text-secondary)" }}>
              Get a free Groq key at{" "}
              <a href="https://console.groq.com/keys" target="_blank" rel="noreferrer"
                className="underline text-amber-400 inline-flex items-center gap-0.5">
                console.groq.com/keys <ExternalLink className="w-3 h-3"/>
              </a>
              {" "}then add <code className="px-1 py-0.5 rounded text-xs" style={{ background:"var(--bg-elevated)" }}>GROQ_API_KEY=your_key</code> in <code className="px-1 py-0.5 rounded text-xs" style={{ background:"var(--bg-elevated)" }}>backend/.env</code> and restart the backend.
            </p>
          </div>
        </motion.div>
      )}

      {/* Chat window */}
      <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.08 }}
        className="card overflow-hidden flex flex-col" style={{ height:600 }}>

        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 flex-shrink-0" style={{ borderBottom:"1px solid var(--border)" }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 relative"
            style={{ background:"linear-gradient(135deg,#4285f4,#8b5cf6)", boxShadow:"0 0 20px rgba(66,133,244,0.4)" }}>
            <MessageSquare className="w-5 h-5 text-white"/>
            <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2"
              style={{ borderColor:"var(--bg-card)" }}/>
          </div>
          <div className="flex-1">
            <p className="font-bold text-sm" style={{ color:"var(--text-primary)" }}>Groq · Llama 3.3 70B</p>
            <p className="text-xs" style={{ color:"var(--text-muted)" }}>
              Real AI · Ultra-fast responses · Multi-turn conversation memory
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="px-2.5 py-1 rounded-full text-[10px] font-black flex items-center gap-1.5"
              style={{ background:"rgba(66,133,244,0.1)", border:"1px solid rgba(66,133,244,0.3)", color:"#93c5fd" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"/>
              GROQ
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 min-h-0">
          <AnimatePresence initial={false}>
            {messages.map((m, i) => (
              <motion.div key={i} initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
                transition={{ duration:0.2 }}
                className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                {/* Avatar */}
                <div className="w-7 h-7 rounded-xl flex-shrink-0 flex items-center justify-center"
                  style={m.role === "user"
                    ? { background:"linear-gradient(135deg,var(--accent),#8b5cf6)" }
                    : { background:"linear-gradient(135deg,rgba(66,133,244,0.2),rgba(139,92,246,0.2))", border:"1px solid rgba(66,133,244,0.3)" }}>
                  {m.role === "user"
                    ? <User className="w-3.5 h-3.5 text-white"/>
                    : <Stars className="w-3.5 h-3.5" style={{ color:"#93c5fd" }}/>}
                </div>
                {/* Bubble */}
                <div className={`max-w-[78%] rounded-2xl px-4 py-3 ${m.role === "user" ? "rounded-tr-sm" : "rounded-tl-sm"}`}
                  style={m.role === "user"
                    ? { background:"linear-gradient(135deg,var(--accent),#4f46e5)", boxShadow:"0 4px 16px var(--accent-glow)" }
                    : { background:"linear-gradient(135deg,rgba(66,133,244,0.06),rgba(139,92,246,0.06))", border:"1px solid rgba(66,133,244,0.2)" }}>
                  {m.role === "assistant"
                    ? <Markdown text={m.content}/>
                    : <p className="text-sm text-white font-medium">{m.content}</p>}
                </div>
              </motion.div>
            ))}
            {sending && (
              <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} className="flex gap-2.5">
                <div className="w-7 h-7 rounded-xl flex items-center justify-center"
                  style={{ background:"linear-gradient(135deg,rgba(66,133,244,0.2),rgba(139,92,246,0.2))", border:"1px solid rgba(66,133,244,0.3)" }}>
                  <Stars className="w-3.5 h-3.5" style={{ color:"#93c5fd" }}/>
                </div>
                <div className="rounded-2xl rounded-tl-sm px-4 py-3"
                  style={{ background:"linear-gradient(135deg,rgba(66,133,244,0.06),rgba(139,92,246,0.06))", border:"1px solid rgba(66,133,244,0.2)" }}>
                  <Dots/>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={endRef}/>
        </div>

        {/* Quick prompts */}
        <div className="px-4 py-3 flex gap-2 overflow-x-auto flex-shrink-0"
          style={{ borderTop:"1px solid var(--border)", scrollbarWidth:"none" }}>
          {quickPrompts.map(({ label, icon:Icon, q: qTxt, color }) => (
            <motion.button key={label} onClick={() => send(qTxt)} disabled={sending}
              whileHover={{ scale:1.04, y:-1 }} whileTap={{ scale:0.95 }}
              className="flex-shrink-0 flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl transition-all disabled:opacity-40"
              style={{ background:`${color}12`, border:`1px solid ${color}30`, color }}>
              <Icon className="w-3.5 h-3.5"/>
              {label}
            </motion.button>
          ))}
        </div>

        {/* Input bar */}
        <div className="px-4 pb-4 flex gap-2.5 flex-shrink-0" style={{ paddingTop:10, borderTop:"1px solid var(--border)" }}>
          <input ref={inRef} className="input flex-1"
            placeholder="Ask Groq anything about your data, tasks, spending, habits…"
            value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && !e.shiftKey && send()}
            disabled={sending}
            style={{ borderRadius:14 }}/>
          <motion.button onClick={() => send()} disabled={sending || !input.trim()}
            className="btn-primary px-4 disabled:opacity-40"
            style={{ background:"linear-gradient(135deg,#4285f4,#8b5cf6)", boxShadow:"0 4px 16px rgba(66,133,244,0.3)" }}
            whileHover={{ scale:1.05 }} whileTap={{ scale:0.93 }}>
            <Send className="w-4 h-4"/>
          </motion.button>
        </div>
      </motion.div>

    </div>
  );
}
