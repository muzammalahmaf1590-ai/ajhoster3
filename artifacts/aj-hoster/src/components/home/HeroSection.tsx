import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Check, ArrowRight, Globe, Shield, Server } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";

// ─────────────────────────────────────────────────────────────────────────────
// 1. PARTICLE CANVAS BACKGROUND
// ─────────────────────────────────────────────────────────────────────────────
function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf: number;
    const COUNT = 70;
    const MAX_D = 110;
    type P = { x: number; y: number; vx: number; vy: number; r: number };

    const resize = () => {
      canvas.width = canvas.offsetWidth * devicePixelRatio;
      canvas.height = canvas.offsetHeight * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const W = () => canvas.offsetWidth;
    const H = () => canvas.offsetHeight;

    const pts: P[] = Array.from({ length: COUNT }, () => ({
      x: Math.random() * W(), y: Math.random() * H(),
      vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.2 + 0.4,
    }));

    const tick = () => {
      ctx.clearRect(0, 0, W(), H());
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W()) p.vx *= -1;
        if (p.y < 0 || p.y > H()) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56,177,237,0.45)";
        ctx.fill();
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < MAX_D) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(56,177,237,${0.1 * (1 - d / MAX_D)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full" style={{ opacity: 0.55 }} />;
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. SVG NETWORK GLOBE WITH ANIMATED DATA PACKETS
// ─────────────────────────────────────────────────────────────────────────────
const NODES = [
  { x: 50, y: 50, label: "PAK", lat: "5ms", primary: true },
  { x: 18, y: 32, label: "UK",  lat: "42ms", primary: false },
  { x: 82, y: 28, label: "US",  lat: "98ms", primary: false },
  { x: 84, y: 64, label: "SG",  lat: "28ms", primary: false },
  { x: 30, y: 72, label: "UAE", lat: "18ms", primary: false },
  { x: 65, y: 78, label: "AU",  lat: "65ms", primary: false },
];

function NetworkGlobe() {
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setPulse(p => (p + 1) % (NODES.length - 1)), 1100);
    return () => clearInterval(id);
  }, []);

  const center = NODES[0];
  const spokes = NODES.slice(1);

  return (
    <svg viewBox="0 0 100 100" className="w-full h-full" style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(56,177,237,0.15)" />
          <stop offset="100%" stopColor="rgba(56,177,237,0)" />
        </radialGradient>
      </defs>

      {/* Background glow blob */}
      <circle cx="50" cy="50" r="42" fill="url(#glow)" />

      {/* Outer ring */}
      <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(56,177,237,0.1)" strokeWidth="0.4" />

      {/* Latitude ellipses */}
      {[30, 44, 58, 70].map(y => (
        <ellipse key={y} cx="50" cy={y} rx={Math.sqrt(42 * 42 - (y - 50) * (y - 50))} ry="4"
          fill="none" stroke="rgba(56,177,237,0.07)" strokeWidth="0.3" />
      ))}

      {/* Longitude lines */}
      {[0, 45, 90, 135].map(a => {
        const rad = (a * Math.PI) / 180;
        return (
          <line key={a}
            x1={50 + 42 * Math.cos(rad)} y1={50 + 42 * Math.sin(rad)}
            x2={50 - 42 * Math.cos(rad)} y2={50 - 42 * Math.sin(rad)}
            stroke="rgba(56,177,237,0.06)" strokeWidth="0.3" />
        );
      })}

      {/* Connection arcs from center to spokes */}
      {spokes.map((node, i) => {
        const mx = (center.x + node.x) / 2;
        const my = Math.min(center.y, node.y) - 14;
        const d = `M ${center.x} ${center.y} Q ${mx} ${my} ${node.x} ${node.y}`;
        return (
          <g key={i}>
            {/* Arc line */}
            <path d={d} fill="none" stroke="rgba(56,177,237,0.18)" strokeWidth="0.4" strokeDasharray="2 2" />
            {/* Traveling packet */}
            <circle r="1.4" fill="#38b1ed" opacity="0.9">
              <animateMotion path={d} dur={`${2.2 + i * 0.45}s`} repeatCount="indefinite" begin={`${i * 0.5}s`} />
            </circle>
            {/* Return packet */}
            <circle r="0.9" fill="rgba(74,222,128,0.8)">
              <animateMotion path={d} dur={`${2.8 + i * 0.4}s`} repeatCount="indefinite" begin={`${i * 0.7 + 1.4}s`} keyPoints="1;0" keyTimes="0;1" calcMode="linear" />
            </circle>
          </g>
        );
      })}

      {/* Node: spokes */}
      {spokes.map((node, i) => (
        <g key={node.label}>
          {i === pulse && (
            <circle cx={node.x} cy={node.y} r="3" fill="none" stroke="#38b1ed" strokeWidth="0.5" opacity="0.7">
              <animate attributeName="r" from="2.5" to="7" dur="1s" repeatCount="indefinite" />
              <animate attributeName="opacity" from="0.7" to="0" dur="1s" repeatCount="indefinite" />
            </circle>
          )}
          <circle cx={node.x} cy={node.y} r="2" fill="rgba(56,177,237,0.7)" />
          <text x={node.x} y={node.y - 4} textAnchor="middle" fontSize="3.2" fill="#94A3B8" fontFamily="monospace" fontWeight="bold">{node.label}</text>
          <text x={node.x} y={node.y + 7} textAnchor="middle" fontSize="2.8" fill="#38b1ed" fontFamily="monospace">{node.lat}</text>
        </g>
      ))}

      {/* Node: center (PAK) */}
      <circle cx={center.x} cy={center.y} r="5" fill="rgba(56,177,237,0.12)" stroke="#38b1ed" strokeWidth="0.6" />
      <circle cx={center.x} cy={center.y} r="3" fill="#38b1ed">
        <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
      </circle>
      <text x={center.x} y={center.y - 7} textAnchor="middle" fontSize="3.5" fill="#38b1ed" fontFamily="monospace" fontWeight="bold">{center.label}</text>
      <text x={center.x} y={center.y + 10} textAnchor="middle" fontSize="2.8" fill="#4ADE80" fontFamily="monospace">{center.lat}</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. LIVE TERMINAL FEED
// ─────────────────────────────────────────────────────────────────────────────
type EventType = "success" | "shield" | "info";
const EVENTS: { text: string; type: EventType }[] = [
  { text: "SSL issued → mybusiness.com ✓", type: "success" },
  { text: "WordPress deployed → techblog.net (1.1s)", type: "success" },
  { text: "DDoS shield: blocked 2.1M req/s", type: "shield" },
  { text: "Auto-scaled: +2 nodes → us-east", type: "info" },
  { text: "Backup: 128GB encrypted ✓", type: "success" },
  { text: "LiteSpeed restart → 0.0s downtime", type: "info" },
  { text: "Free SSL renewed → mystore.io ✓", type: "success" },
  { text: "CDN cache warmed → 94% hit rate", type: "info" },
  { text: "cPanel provisioned → client.com ✓", type: "success" },
  { text: "Firewall rule applied → 99.2% clean", type: "shield" },
];
const TYPE_COLOR: Record<EventType, string> = {
  success: "#4ADE80",
  shield: "#818CF8",
  info: "#38b1ed",
};

function TerminalFeed() {
  const [lines, setLines] = useState<Array<{ text: string; type: EventType; ts: string }>>([]);
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const stamp = () => new Date().toLocaleTimeString("en", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const id = setInterval(() => {
      const ev = EVENTS[idx % EVENTS.length];
      setLines(prev => [...prev.slice(-5), { ...ev, ts: stamp() }]);
      setIdx(i => i + 1);
    }, 1700);
    return () => clearInterval(id);
  }, [idx]);

  return (
    <div className="font-mono text-[10px] min-h-[108px] space-y-1.5">
      <AnimatePresence mode="popLayout">
        {lines.map((l, i) => (
          <motion.div
            key={`${i}-${l.text}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1 - (lines.length - 1 - i) * 0.18, y: 0 }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-2 leading-none"
          >
            <span className="text-[#3D4F6B] shrink-0 tabular-nums">{l.ts}</span>
            <span style={{ color: TYPE_COLOR[l.type] }}>{l.text}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. LIVE COUNTING STAT
// ─────────────────────────────────────────────────────────────────────────────
function CountUp({ to, label, suffix = "" }: { to: number; label: string; suffix?: string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let cur = 0;
    const step = to / 55;
    const id = setInterval(() => {
      cur += step;
      if (cur >= to) { setVal(to); clearInterval(id); } else setVal(Math.floor(cur));
    }, 18);
    return () => clearInterval(id);
  }, [to]);
  return (
    <div className="text-center">
      <div className="text-xl font-display font-black text-white leading-none">{val.toLocaleString()}{suffix}</div>
      <div className="text-[10px] text-[#475569] mt-1 font-medium">{label}</div>
    </div>
  );
}

function StatBadge({ val, label }: { val: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-xl font-display font-black text-white leading-none">{val}</div>
      <div className="text-[10px] text-[#475569] mt-1 font-medium">{label}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. MAIN HERO
// ─────────────────────────────────────────────────────────────────────────────
export function HeroSection() {
  const { content } = useContent();
  const h = content.hero;

  return (
    <section
      className="relative flex items-center min-h-screen pt-20 pb-10 overflow-hidden"
      style={{ background: "linear-gradient(160deg,#050B18 0%,#060A14 60%,#04080F 100%)" }}
    >
      {/* Particle network */}
      <ParticleCanvas />

      {/* Center radial glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 90% 70% at 50% 45%,rgba(56,177,237,0.05) 0%,transparent 65%)" }} />

      {/* Horizontal scan line texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.012]"
        style={{ backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(56,177,237,1) 2px,rgba(56,177,237,1) 3px)", backgroundSize: "100% 3px" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 items-center">

          {/* ── LEFT: TEXT ── */}
          <div className="flex flex-col">

            {/* Status chip */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 mb-7 flex-wrap">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold"
                style={{ background: "rgba(56,177,237,0.07)", border: "1px solid rgba(56,177,237,0.2)", color: "#38b1ed" }}>
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                </span>
                6 Data Centers Online
              </div>
              <span className="text-[11px] text-[#374151] font-mono">· 14ms avg latency</span>
            </motion.div>

            {/* Headline */}
            <h1 className="font-display font-black leading-[1.05] tracking-tight mb-5 text-white">
              {[h.headline1, h.headline2].map((line, i) => (
                <motion.span key={i} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.1, duration: 0.55 }}
                  className="block text-4xl md:text-5xl lg:text-[3.4rem]">
                  {line}
                </motion.span>
              ))}
              <motion.span initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.55 }}
                className="block text-4xl md:text-5xl lg:text-[3.4rem]"
                style={{ background: "linear-gradient(100deg,#38b1ed 0%,#65ccf7 50%,#4ADE80 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                {h.headline3}
              </motion.span>
            </h1>

            {/* Subtitle */}
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}
              className="text-[#4B5A72] text-sm leading-relaxed mb-6 max-w-md">
              {h.subtitle}
            </motion.p>

            {/* Feature chips */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.52 }}
              className="flex flex-wrap gap-2 mb-7">
              {h.featureItems.map((f, i) => (
                <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold text-[#6B7F99]"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <Check className="w-2.5 h-2.5 text-[#38b1ed] shrink-0" strokeWidth={3} />
                  {f}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-3 mb-9">
              <a href={h.ctaPrimaryLink}
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-extrabold text-sm text-black transition-all duration-300 hover:-translate-y-1"
                style={{ background: "linear-gradient(135deg,#38b1ed,#4dbef0)", boxShadow: "0 0 0 0 rgba(56,177,237,0.4)" }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 30px rgba(56,177,237,0.45)"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.boxShadow = "none"}
              >
                <Zap className="w-4 h-4" />
                {h.ctaPrimaryText}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </a>
              <a href={h.ctaSecondaryLink}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-bold text-sm text-[#6B7F99] transition-all duration-300 hover:-translate-y-1 hover:text-white"
                style={{ border: "1px solid rgba(255,255,255,0.08)" }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}
              >
                {h.ctaSecondaryText}
              </a>
            </motion.div>

            {/* Live counting stats */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.78 }}
              className="grid grid-cols-4 gap-4 pt-6"
              style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
              <CountUp to={100} suffix="K+" label="Sites Hosted" />
              <StatBadge val="99.9%" label="Uptime SLA" />
              <CountUp to={49} suffix="★" label="Rating" />
              <StatBadge val="24/7" label="Support" />
            </motion.div>
          </div>

          {/* ── RIGHT: VISUALIZATION ── */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.28, duration: 0.75 }}
            className="relative flex flex-col"
          >
            {/* Main card */}
            <div className="relative rounded-2xl overflow-hidden"
              style={{
                background: "linear-gradient(145deg,#09111F,#050B17)",
                border: "1px solid rgba(56,177,237,0.14)",
                boxShadow: "0 0 70px rgba(56,177,237,0.07), 0 40px 80px rgba(0,0,0,0.65)",
              }}>

              {/* Card header bar */}
              <div className="px-5 py-3 flex items-center justify-between"
                style={{ borderBottom: "1px solid rgba(56,177,237,0.07)" }}>
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-[#38b1ed]" />
                  <span className="text-[11px] font-bold text-[#3D4F6B] uppercase tracking-widest">Global Infrastructure</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] text-emerald-400 font-mono font-bold">ALL SYSTEMS GO</span>
                </div>
              </div>

              {/* Globe */}
              <div className="relative px-5 pt-4 pb-2">
                {/* Orbit rings behind globe */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 55, ease: "linear" }}
                    className="absolute w-[220px] h-[220px] rounded-full"
                    style={{ border: "1px dashed rgba(56,177,237,0.1)" }} />
                  <motion.div animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 38, ease: "linear" }}
                    className="absolute w-[160px] h-[160px] rounded-full"
                    style={{ border: "1px dashed rgba(56,177,237,0.07)" }} />
                  <div className="w-[100px] h-[100px] rounded-full opacity-15"
                    style={{ background: "radial-gradient(circle,#38b1ed,transparent)" }} />
                </div>
                <div className="relative h-[200px] flex items-center justify-center">
                  <div className="w-[200px] h-[200px] relative">
                    <NetworkGlobe />
                  </div>
                </div>
              </div>

              {/* Live metrics row */}
              <div className="grid grid-cols-3 gap-2 px-4 pb-3">
                {[
                  { label: "Req / sec", val: "4.2M", color: "#38b1ed" },
                  { label: "Avg Latency", val: "14ms", color: "#4ADE80" },
                  { label: "SSL Active", val: "128K", color: "#818CF8" },
                ].map((m, i) => (
                  <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.55 + i * 0.08 }}
                    className="rounded-xl p-2.5 text-center"
                    style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <div className="text-base font-display font-black" style={{ color: m.color }}>{m.val}</div>
                    <div className="text-[9px] text-[#2D3D50] font-bold uppercase tracking-wide mt-0.5">{m.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Terminal */}
              <div className="px-4 pb-4">
                <div className="rounded-xl p-3"
                  style={{ background: "rgba(0,0,0,0.35)", border: "1px solid rgba(56,177,237,0.06)" }}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full" style={{ background: "rgba(239,68,68,0.5)" }} />
                      <div className="w-2 h-2 rounded-full" style={{ background: "rgba(234,179,8,0.5)" }} />
                      <div className="w-2 h-2 rounded-full" style={{ background: "rgba(74,222,128,0.5)" }} />
                    </div>
                    <span className="text-[9px] text-[#2D3D50] font-mono">live-activity.log</span>
                    <div className="ml-auto flex items-center gap-1">
                      <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-[9px] text-emerald-400 font-mono">LIVE</span>
                    </div>
                  </div>
                  <TerminalFeed />
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <motion.div animate={{ y: [0, -9, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="absolute -top-5 -right-3 sm:-right-6 px-3 py-2 rounded-xl flex items-center gap-2 z-20"
              style={{ background: "rgba(6,10,20,0.95)", border: "1px solid rgba(56,177,237,0.28)", boxShadow: "0 0 24px rgba(56,177,237,0.13)" }}>
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#4ade80] animate-pulse" />
              <span className="text-white font-bold text-xs whitespace-nowrap">{h.uptimeBadge}</span>
            </motion.div>

            <motion.div animate={{ y: [0, 9, 0] }} transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 -left-3 sm:-left-6 px-3 py-2 rounded-xl flex items-center gap-2 z-20"
              style={{ background: "rgba(6,10,20,0.95)", border: "1px solid rgba(251,191,36,0.28)", boxShadow: "0 0 24px rgba(251,191,36,0.1)" }}>
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-amber-400 font-bold text-xs whitespace-nowrap">{h.speedBadge}</span>
            </motion.div>

            <motion.div animate={{ x: [0, -7, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 2 }}
              className="absolute top-1/3 -left-3 sm:-left-8 px-3 py-2 rounded-xl flex items-center gap-2 z-20"
              style={{ background: "rgba(6,10,20,0.95)", border: "1px solid rgba(129,140,248,0.28)", boxShadow: "0 0 24px rgba(129,140,248,0.1)" }}>
              <Shield className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-indigo-400 font-bold text-xs whitespace-nowrap">DDoS Shield</span>
            </motion.div>

            <motion.div animate={{ x: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-1/3 -right-3 sm:-right-7 px-3 py-2 rounded-xl flex items-center gap-2 z-20"
              style={{ background: "rgba(6,10,20,0.95)", border: "1px solid rgba(74,222,128,0.25)", boxShadow: "0 0 24px rgba(74,222,128,0.08)" }}>
              <Server className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-bold text-xs whitespace-nowrap">LiteSpeed</span>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
