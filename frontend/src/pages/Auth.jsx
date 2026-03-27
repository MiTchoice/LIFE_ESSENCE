import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Zap, GraduationCap, User, Mail, Lock, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { authApi } from "../api";
import useStore from "../store/useStore";

const FEATURES = [
  { icon:"✅", text:"AI-powered task prioritisation" },
  { icon:"⏱️", text:"Live time tracker with analytics" },
  { icon:"💰", text:"Personal finance & budget tracking" },
  { icon:"🤖", text:"Smart AI assistant with live data" },
  { icon:"📊", text:"Interactive dashboard & heatmaps" },
];

export default function Auth() {
  const { setAuth } = useStore();
  const [mode,   setMode]   = useState("login");
  const [loading,setLoading]= useState(false);
  const [showPw, setShowPw] = useState(false);
  const [error,  setError]  = useState("");
  const [form,   setForm]   = useState({ name:"", email:"", password:"" });
  const [mousePos, setMousePos] = useState({ x:0, y:0 });
  const [ripples, setRipples] = useState([]);
  const s = (k,v) => { setForm(f=>({...f,[k]:v})); setError(""); };

  const submit = async (e) => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const fn  = mode==="login" ? authApi.login : authApi.register;
      const res = await fn(mode==="login" ? { email:form.email, password:form.password } : form);
      setAuth(res.user, res.token);
    } catch(err) { setError(err.error || "Something went wrong"); }
    finally      { setLoading(false); }
  };

  const addRipple = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ripple = { id: Date.now(), x, y };
    setRipples(r => [...r, ripple]);
    setTimeout(() => setRipples(r => r.filter(rp => rp.id !== ripple.id)), 600);
  };

  return (
    <div style={{ minHeight:"100vh", display:"flex", overflow:"hidden", background:"var(--bg-base)", position:"relative" }}
      onMouseMove={(e) => {
        setMousePos({ x: e.clientX, y: e.clientY });
      }}>

      {/* Left panel — EXTREME 3D BACKGROUND */}
      <div className="hidden lg:flex lg:w-[54%] flex-col justify-between"
        style={{ 
          padding:48, background:"var(--bg-surface)", borderRight:"1px solid var(--border)", 
          position:"relative", overflow:"hidden"
        }}>
        
        {/* 🎨 ULTRA 3D BACKGROUND — Multi-Layer Adaptive Gradients */}
        {/* Layer 1 — Dynamic Accent Orb */}
        <motion.div 
          animate={{ 
            x: [0, 50, -30, 0], 
            y: [0, -50, 30, 0],
            scale: [1, 1.3, 0.9, 1],
            rotate: [0, 180, -180, 0]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          style={{ 
            position:"absolute", top:-150, left:-80, width:600, height:600, 
            borderRadius:"50%", opacity:0.3,
            background:"radial-gradient(circle, var(--accent) 0%, transparent 70%)", 
            filter:"blur(100px)", pointerEvents:"none",
            transform: "translate3d(0, 0, 100px)"
          }}/>
        
        {/* Layer 2 — Green Orb */}
        <motion.div 
          animate={{ 
            x: [0, -60, 40, 0], 
            y: [0, 60, -40, 0],
            scale: [1, 1.25, 0.95, 1]
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          style={{ 
            position:"absolute", bottom:-120, right:-60, width:550, height:550, 
            borderRadius:"50%", opacity:0.28,
            background:"radial-gradient(circle, var(--green) 0%, transparent 70%)", 
            filter:"blur(100px)", pointerEvents:"none",
            transform: "translate3d(0, 0, 80px)"
          }}/>
        
        {/* Layer 3 — Purple Orb */}
        <motion.div 
          animate={{ 
            x: [0, 70, -50, 0], 
            y: [0, 40, -60, 0],
            rotate: [0, -360, 360, 0]
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          style={{ 
            position:"absolute", top:"30%", right:"-200px", width:500, height:500, 
            borderRadius:"50%", opacity:0.25,
            background:"radial-gradient(circle, var(--purple) 0%, transparent 70%)", 
            filter:"blur(90px)", pointerEvents:"none",
            transform: "translate3d(0, 0, 60px)"
          }}/>

        {/* Layer 4 — Cyan Orb for extra dimension */}
        <motion.div 
          animate={{ 
            x: [0, -40, 60, 0], 
            y: [0, -60, 40, 0]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          style={{ 
            position:"absolute", bottom:"20%", left:"-100px", width:450, height:450, 
            borderRadius:"50%", opacity:0.2,
            background:"radial-gradient(circle, var(--cyan) 0%, transparent 70%)", 
            filter:"blur(85px)", pointerEvents:"none",
            transform: "translate3d(0, 0, 40px)"
          }}/>

        {/* Layer 5 — Animated Mesh Grid */}
        <motion.div 
          animate={{ 
            opacity: [0.06, 0.18, 0.06]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{ 
            position:"absolute", inset:0,
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236c7eff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
            backgroundSize: "80px 80px",
            pointerEvents:"none",
            transform: "translate3d(0, 0, 20px)"
          }}/>
        
        {/* Layer 6 — Advanced Floating Particles with Depth */}
        {[...Array(12)].map((_, i) => (
          <motion.div 
            key={i}
            animate={{
              y: [0, -400, 0],
              x: [0, Math.sin(i * 0.5) * 150, 0],
              opacity: [0, 0.7, 0],
              rotate: [0, 360 * (i % 2 === 0 ? 1 : -1), 0],
              scale: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 10 + i * 0.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.15
            }}
            style={{
              position:"absolute",
              width: 3 + i * 0.6,
              height: 3 + i * 0.6,
              borderRadius:"50%",
              background: ["var(--accent)", "var(--green)", "var(--purple)", "var(--cyan)"][i % 4],
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              pointerEvents: "none",
              boxShadow: `0 0 ${12 + i * 2}px ${["var(--accent)", "var(--green)", "var(--purple)", "var(--cyan)"][i % 4]}`,
              filter: "blur(0.5px)",
              transform: `translate3d(0, 0, ${40 - i * 3}px)`
            }}
          />
        ))}

        {/* Content with 3D positioning */}
        <div style={{ position:"relative", zIndex:20, transform: "translate3d(0, 0, 120px)" }}>
          <motion.div 
          animate={{ 
            x: [0, -40, 0], 
            y: [0, 40, 0],
            scale: [1, 1.15, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          style={{ 
            position:"absolute", bottom:-120, right:-60, width:450, height:450, 
            borderRadius:"50%", opacity:0.2,
            background:"radial-gradient(circle, var(--green) 0%, transparent 70%)", 
            filter:"blur(80px)", pointerEvents:"none" 
          }}/>
        
        {/* Layer 3 — Middle Purple Orb */}
        <motion.div 
          animate={{ 
            x: [0, 50, 0], 
            y: [0, 50, 0]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          style={{ 
            position:"absolute", top:"40%", right:"-200px", width:400, height:400, 
            borderRadius:"50%", opacity:0.18,
            background:"radial-gradient(circle, var(--purple) 0%, transparent 70%)", 
            filter:"blur(70px)", pointerEvents:"none" 
          }}/>

        {/* Layer 4 — Mesh Grid Background */}
        <motion.div 
          animate={{ 
            opacity: [0.08, 0.15, 0.08]
          }}
          transition={{ duration: 6, repeat: Infinity }}
          style={{ 
            position:"absolute", inset:0,
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236c7eff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
            backgroundSize: "60px 60px",
            pointerEvents:"none"
          }}/>
        
        {/* Layer 5 — Floating Particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div 
            key={i}
            animate={{
              y: [0, -300, 0],
              x: [0, Math.sin(i) * 100, 0],
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: 8 + i * 1,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2
            }}
            style={{
              position:"absolute",
              width: 2 + i * 0.5,
              height: 2 + i * 0.5,
              borderRadius:"50%",
              background: ["var(--accent)", "var(--green)", "var(--purple)", "var(--blue)"][i % 4],
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              pointerEvents: "none",
              boxShadow: `0 0 ${10 + i * 2}px ${["var(--accent)", "var(--green)", "var(--purple)", "var(--blue)"][i % 4]}`
            }}
          />
        ))}

        {/* Content — Logo */}
        <div style={{ position:"relative", zIndex:10 }}>
          <motion.div 
            initial={{ opacity:0, scale:0.8 }} 
            animate={{ opacity:1, scale:1 }} 
            transition={{ duration:0.6, delay:0.1 }}
            style={{ display:"flex", alignItems:"center", gap:12, marginBottom:4 }}>
            <motion.div 
              whileHover={{ scale:1.1, rotate:10 }}
              style={{ width:46, height:46, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center",
                background:"linear-gradient(135deg,var(--accent),#8b5cf6)", boxShadow:"0 0 28px var(--accent-glow)" }}>
              <Zap style={{ width:22, height:22, color:"white" }}/>
            </motion.div>
            <span style={{ fontSize:28, fontWeight:900, letterSpacing:"-0.03em", color:"var(--text-primary)" }}>ESSENCE</span>
          </motion.div>
          <p style={{ fontSize:12, fontWeight:700, letterSpacing:"0.18em", textTransform:"uppercase",
            background:"linear-gradient(90deg,var(--accent),var(--green))", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
            marginLeft:58 }}>MyLifeMyChoice</p>
        </div>

        {/* Hero text */}
        <motion.div 
          initial={{ opacity:0, y:20 }} 
          animate={{ opacity:1, y:0 }} 
          transition={{ duration:0.6, delay:0.2 }}
          style={{ position:"relative", zIndex:10 }}>
          <h2 style={{ fontSize:36, fontWeight:900, letterSpacing:"-0.03em", lineHeight:1.15, color:"var(--text-primary)", marginBottom:8 }}>
            Track. Plan.{" "}
            <span style={{ background:"linear-gradient(135deg,var(--accent),var(--green))", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
              Improve.
            </span>
          </h2>
          <p style={{ fontSize:14, color:"var(--text-muted)", marginBottom:32 }}>
            Everything you need to be your most productive self, powered by real data.
          </p>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {FEATURES.map((f,i) => (
              <motion.div key={i} 
                initial={{ opacity:0, x:-16 }} 
                animate={{ opacity:1, x:0 }} 
                transition={{ delay:0.3+i*0.09 }}
                whileHover={{ x:8 }}
                style={{ display:"flex", alignItems:"center", gap:12 }}>
                <motion.div 
                  whileHover={{ scale:1.15, rotate:10 }}
                  style={{ width:30, height:30, borderRadius:9, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0,
                    background:"rgba(108,114,255,0.1)", border:"1px solid rgba(108,114,255,0.2)", fontSize:15, boxShadow:"0 0 12px rgba(108,114,255,0.2)" }}>{f.icon}</motion.div>
                <span style={{ fontSize:13, color:"var(--text-secondary)" }}>{f.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team */}
        <motion.div 
          initial={{ opacity:0, y:20 }} 
          animate={{ opacity:1, y:0 }} 
          transition={{ duration:0.6, delay:0.4 }}
          style={{ position:"relative", zIndex:10 }}>
          <motion.div 
            whileHover={{ scale:1.02, y:-4 }}
            style={{ borderRadius:16, padding:16, background:"rgba(108,114,255,0.06)", border:"1px solid var(--border)", 
              boxShadow:"0 8px 32px rgba(108,114,255,0.1)", backdropFilter:"blur(10px)" }}>
            <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:12 }}>
              <GraduationCap style={{ width:14, height:14, color:"var(--accent)" }}/>
              <span style={{ fontSize:10, fontWeight:800, textTransform:"uppercase", letterSpacing:"0.2em", color:"var(--text-muted)" }}>
                NIT Hamirpur · Group Project
              </span>
            </div>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              {[["Mitrasen Yadav","#6c72ff"],["Ashish Garg","#23d18b"],["Anshul Thakur","#a78bfa"]].map(([n,c])=>(
                <motion.span 
                  key={n}
                  whileHover={{ scale:1.08, y:-2 }}
                  style={{ padding:"4px 12px", borderRadius:20, fontSize:11, fontWeight:700, color:"white",
                    background:`${c}20`, border:`1px solid ${c}40`, boxShadow:`0 0 12px ${c}40`, cursor:"default" }}>{n}</motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
        </div>
      </div>

      {/* Right panel — form with GLASSMORPHISM 🎨 */}
      <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", padding:24, position:"relative" }}>
        
        {/* Glow effect following mouse */}
        <motion.div 
          animate={{ 
            x: mousePos.x * 0.1 - 200,
            y: mousePos.y * 0.1 - 200
          }}
          style={{ 
            position:"absolute", width:400, height:400, 
            borderRadius:"50%",
            background:"radial-gradient(circle, var(--accent-glow), transparent)",
            filter:"blur(80px)",
            opacity:0.15,
            pointerEvents:"none",
            zIndex:0
          }}/>

        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.4, ease:[0.22,1,0.36,1] }}
          style={{ width:"100%", maxWidth:420, position:"relative", zIndex:1 }}>

          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <motion.div 
              whileHover={{ scale:1.1, rotate:5 }}
              style={{ width:36, height:36, borderRadius:11, display:"flex", alignItems:"center", justifyContent:"center",
                background:"linear-gradient(135deg,var(--accent),#8b5cf6)", boxShadow:"0 0 20px var(--accent-glow)" }}>
              <Zap style={{ width:16, height:16, color:"white" }}/>
            </motion.div>
            <span style={{ fontSize:22, fontWeight:900, color:"var(--text-primary)" }}>ESSENCE</span>
          </div>

          <motion.div 
            whileHover={{ y:-4, boxShadow:"0 40px 100px rgba(0,0,0,0.3)" }}
            style={{ borderRadius:24, padding:32, 
              background:"rgba(15,20,32,0.7)", 
              backdropFilter:"blur(16px)",
              border:"1px solid rgba(108,114,255,0.2)", 
              boxShadow:"0 32px 80px rgba(0,0,0,0.25), 0 0 60px rgba(108,114,255,0.1)", 
              position:"relative", overflow:"hidden" }}>
            
            {/* Inner glow */}
            <div style={{ position:"absolute", inset:0, borderRadius:24, 
              background:"linear-gradient(135deg, rgba(108,114,255,0.08), rgba(35,209,139,0.04))",
              pointerEvents:"none" }}/>

            <div style={{ position:"relative", zIndex:1 }}>
              <motion.div 
                initial={{ opacity:0 }}
                animate={{ opacity:1 }}
                transition={{ delay:0.2 }}
                style={{ marginBottom:24 }}>
                <h1 style={{ fontSize:22, fontWeight:900, letterSpacing:"-0.025em", color:"var(--text-primary)", marginBottom:4 }}>
                  {mode==="login" ? "Welcome back 👋" : "Get started free 🚀"}
                </h1>
                <p style={{ fontSize:13, color:"var(--text-muted)" }}>
                  {mode==="login" ? "Sign in to your personal dashboard" : "Create your ESSENCE account"}
                </p>
              </motion.div>

              {/* Mode toggle with GLOW */}
              <motion.div 
                initial={{ opacity:0, scale:0.95 }}
                animate={{ opacity:1, scale:1 }}
                transition={{ delay:0.15 }}
                style={{ display:"flex", borderRadius:14, padding:4, marginBottom:22, background:"var(--bg-surface)", 
                  border:"1px solid var(--border)", boxShadow:"0 0 20px rgba(108,114,255,0.1)" }}>
                {["login","register"].map(m => (
                  <motion.button key={m} onClick={() => { setMode(m); setError(""); setForm({name:"",email:"",password:""}); }}
                    whileHover={{ scale:1.02 }}
                    whileTap={{ scale:0.98 }}
                    style={{ flex:1, padding:"9px 0", borderRadius:11, fontSize:12, fontWeight:700,
                      cursor:"pointer", border:"none", transition:"all 0.18s ease",
                      background: mode===m ? "linear-gradient(135deg, var(--accent), var(--accent-light))" : "transparent",
                      boxShadow: mode===m ? "0 0 20px var(--accent-glow)" : "none",
                      color: mode===m ? "white" : "var(--text-muted)" }}>
                    {m==="login" ? "Sign In" : "Sign Up"}
                  </motion.button>
                ))}
              </motion.div>

              <AnimatePresence>
                {error && (
                  <motion.div initial={{ opacity:0, y:-6, scale:0.95 }} animate={{ opacity:1, y:0, scale:1 }} exit={{ opacity:0 }}
                    style={{ marginBottom:16, padding:"10px 14px", borderRadius:11, fontSize:13, fontWeight:600,
                      color:"var(--red)", background:"rgba(255,95,126,0.12)", border:"1px solid rgba(255,95,126,0.35)",
                      display:"flex", alignItems:"center", gap:8, boxShadow:"0 0 20px rgba(255,95,126,0.15)" }}>
                    <span style={{ width:18, height:18, borderRadius:"50%", background:"var(--red)",
                      display:"flex", alignItems:"center", justifyContent:"center",
                      fontSize:10, fontWeight:900, color:"white", flexShrink:0 }}>!</span>
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={submit} style={{ display:"flex", flexDirection:"column", gap:14 }}>
                <AnimatePresence>
                  {mode==="register" && (
                    <motion.div initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:"auto" }} exit={{ opacity:0, height:0 }}>
                      <label className="label">Full Name</label>
                      <motion.div 
                        whileHover={{ scale:1.02 }}
                        style={{ position:"relative" }}>
                        <User style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", width:14, height:14, color:"var(--text-muted)" }}/>
                        <input className="input" style={{ paddingLeft:36, boxShadow:"0 0 20px rgba(108,114,255,0.08)" }} 
                          placeholder="e.g. Mitrasen Yadav" required={mode==="register"}
                          value={form.name} onChange={e=>s("name",e.target.value)}/>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div>
                  <label className="label">Email</label>
                  <motion.div 
                    whileHover={{ scale:1.02 }}
                    style={{ position:"relative" }}>
                    <Mail style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", width:14, height:14, color:"var(--text-muted)" }}/>
                    <input type="email" className="input" style={{ paddingLeft:36, boxShadow:"0 0 20px rgba(108,114,255,0.08)" }} 
                      placeholder="you@example.com" required
                      value={form.email} onChange={e=>s("email",e.target.value)}/>
                  </motion.div>
                </div>

                <div>
                  <label className="label">Password</label>
                  <motion.div 
                    whileHover={{ scale:1.02 }}
                    style={{ position:"relative" }}>
                    <Lock style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", width:14, height:14, color:"var(--text-muted)" }}/>
                    <input type={showPw?"text":"password"} className="input" style={{ paddingLeft:36, paddingRight:40, boxShadow:"0 0 20px rgba(108,114,255,0.08)" }}
                      placeholder="Min. 6 characters" required minLength={6}
                      value={form.password} onChange={e=>s("password",e.target.value)}/>
                    <motion.button type="button" onClick={()=>setShowPw(!showPw)}
                      whileHover={{ scale:1.1 }}
                      style={{ position:"absolute", right:12, top:"50%", transform:"translateY(-50%)",
                        background:"none", border:"none", cursor:"pointer", color:"var(--text-muted)", lineHeight:1 }}>
                      {showPw ? <EyeOff style={{ width:14, height:14 }}/> : <Eye style={{ width:14, height:14 }}/>}
                    </motion.button>
                  </motion.div>
                </div>

                <motion.button type="submit" disabled={loading} 
                  onMouseDown={addRipple}
                  whileHover={{ scale:1.03, boxShadow:"0 12px 50px rgba(108,114,255,0.5)" }}
                  whileTap={{ scale:0.96 }}
                  style={{ width:"100%", display:"flex", alignItems:"center", justifyContent:"center", gap:8,
                    padding:13, borderRadius:14, fontWeight:800, fontSize:14, color:"white", cursor:"pointer",
                    background:"linear-gradient(135deg,var(--accent),#4f46e5)", border:"none",
                    boxShadow:"0 6px 32px var(--accent-glow), 0 0 60px rgba(108,114,255,0.3)", 
                    transition:"all 0.2s cubic-bezier(0.22,1,0.36,1)",
                    opacity: loading ? 0.6 : 1,
                    position:"relative",
                    overflow:"hidden"
                  }}>
                  {/* Ripple Effect */}
                  <AnimatePresence>
                    {ripples.map(ripple => (
                      <motion.div
                        key={ripple.id}
                        initial={{ scale: 0, opacity: 0.6 }}
                        animate={{ scale: 4, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        style={{
                          position: "absolute",
                          width: 20,
                          height: 20,
                          borderRadius: "50%",
                          background: "rgba(255, 255, 255, 0.8)",
                          left: ripple.x - 10,
                          top: ripple.y - 10,
                          pointerEvents: "none",
                        }}
                      />
                    ))}
                  </AnimatePresence>
                  
                  {loading
                    ? <motion.div animate={{ rotate:360 }} transition={{ duration:0.7, repeat:Infinity, ease:"linear" }}
                        style={{ width:18, height:18, border:"2px solid rgba(255,255,255,0.3)", borderTopColor:"white", borderRadius:"50%" }}/>
                    : <>{mode==="login" ? "Sign In" : "Create Account"} <ArrowRight style={{ width:16, height:16 }}/></>}
                </motion.button>
              </form>

              <p style={{ textAlign:"center", marginTop:18, fontSize:13, color:"var(--text-muted)" }}>
                {mode==="login" ? "Don't have an account? " : "Already registered? "}
                <motion.button onClick={() => { setMode(mode==="login"?"register":"login"); setError(""); }}
                  whileHover={{ scale:1.05 }}
                  style={{ fontWeight:700, color:"var(--accent)", background:"none", border:"none", cursor:"pointer",
                    transition:"opacity 0.12s" }}>
                  {mode==="login" ? "Sign up free" : "Sign in"}
                </motion.button>
              </p>
            </div>
          </motion.div>

          <p className="text-center mt-5 text-xs lg:hidden" style={{ color:"var(--text-muted)" }}>
            ESSENCE · MyLifeMyChoice · NIT Hamirpur
          </p>
        </motion.div>
      </div>
    </div>
  );
}
