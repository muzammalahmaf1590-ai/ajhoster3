import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function AnimatedCounter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const spring = useSpring(count, { duration: 1800, bounce: 0 });
  const display = useTransform(spring, (v) => `${v.toFixed(decimals)}${suffix}`);

  useEffect(() => {
    if (isInView) count.set(to);
  }, [isInView, to, count]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

const features = [
  {
    id: "speed",
    title: "LiteSpeed Web Server",
    desc: "Up to 5× faster than Apache with built-in LSCache for instant page delivery worldwide.",
    stat: "5",
    statSuffix: "×",
    statLabel: "Faster than Apache",
    color: "#F59E0B",
    bg: "rgba(245,158,11,0.08)",
    border: "rgba(245,158,11,0.25)",
    glow: "rgba(245,158,11,0.2)",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
        <motion.path
          d="M28 4L8 28h16l-4 16 20-24H24L28 4z"
          stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          fill="rgba(245,158,11,0.15)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      </svg>
    ),
    size: "large",
  },
  {
    id: "uptime",
    title: "99.9% Uptime SLA",
    desc: "Redundant infrastructure ensures your site is always online, backed by a rock-solid SLA.",
    stat: "99.9",
    statSuffix: "%",
    statLabel: "Uptime Guaranteed",
    color: "#4ADE80",
    bg: "rgba(74,222,128,0.08)",
    border: "rgba(74,222,128,0.25)",
    glow: "rgba(74,222,128,0.2)",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
        <motion.circle cx="24" cy="24" r="18" stroke="#4ADE80" strokeWidth="2"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          strokeDasharray="1" strokeDashoffset="0"
        />
        <motion.path d="M6 24 L14 24 L18 14 L22 34 L26 20 L30 28 L34 24 L42 24"
          stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
        />
      </svg>
    ),
    size: "medium",
  },
  {
    id: "ssl",
    title: "Free SSL Certificate",
    desc: "Auto-renewing SSL certificates on every plan. A+ rated security that boosts your SEO.",
    stat: "A+",
    statSuffix: "",
    statLabel: "SSL Security Grade",
    color: "#60A5FA",
    bg: "rgba(96,165,250,0.08)",
    border: "rgba(96,165,250,0.25)",
    glow: "rgba(96,165,250,0.2)",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
        <motion.path d="M24 4L8 10v14c0 10 7 19 16 22 9-3 16-12 16-22V10L24 4z"
          stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          fill="rgba(96,165,250,0.12)"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
        <motion.path d="M17 24l5 5 9-9"
          stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        />
      </svg>
    ),
    size: "medium",
  },
  {
    id: "support",
    title: "24/7 Expert Support",
    desc: "Real humans available around the clock via live chat and tickets — not bots.",
    stat: "24",
    statSuffix: "/7",
    statLabel: "Human Support",
    color: "#A78BFA",
    bg: "rgba(167,139,250,0.08)",
    border: "rgba(167,139,250,0.25)",
    glow: "rgba(167,139,250,0.2)",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
        <motion.path d="M8 20a16 16 0 1132 0v6a4 4 0 01-4 4H28a4 4 0 01-4-4v-4a4 4 0 014-4h8"
          stroke="#A78BFA" strokeWidth="2.5" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
        <motion.circle cx="24" cy="38" r="3" fill="#A78BFA"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 1.4, type: "spring" }}
        />
      </svg>
    ),
    size: "medium",
  },
  {
    id: "backup",
    title: "Daily Auto Backups",
    desc: "Automated daily backups with one-click restore. Your data is always protected.",
    stat: "30",
    statSuffix: " Days",
    statLabel: "Backup History",
    color: "#38b1ed",
    bg: "rgba(56,177,237,0.08)",
    border: "rgba(56,177,237,0.25)",
    glow: "rgba(56,177,237,0.2)",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
        <motion.path d="M36 24a12 12 0 10-12 12"
          stroke="#38b1ed" strokeWidth="2.5" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />
        <motion.path d="M30 36l6 6 6-6"
          stroke="#38b1ed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
        />
        <motion.path d="M36 42V30"
          stroke="#38b1ed" strokeWidth="2.5" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.4, delay: 1.5 }}
        />
        <motion.path d="M16 10c-4.4 0-8 3.1-8 7 0 .3 0 .7.1 1A7 7 0 1014 28h6"
          stroke="#38b1ed" strokeWidth="2" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        />
      </svg>
    ),
    size: "medium",
  },
  {
    id: "ddos",
    title: "DDoS Protection",
    desc: "Enterprise-grade mitigation blocks malicious traffic before it reaches your server.",
    stat: "200",
    statSuffix: "Gbps",
    statLabel: "Attack Mitigation",
    color: "#F87171",
    bg: "rgba(248,113,113,0.08)",
    border: "rgba(248,113,113,0.25)",
    glow: "rgba(248,113,113,0.2)",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
        <motion.path d="M24 4L8 10v14c0 10 7 19 16 22 9-3 16-12 16-22V10L24 4z"
          stroke="#F87171" strokeWidth="2.5" fill="rgba(248,113,113,0.1)"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1.2 }}
        />
        {[[-8, 0], [8, 0], [0, -8], [0, 8]].map(([dx, dy], i) => (
          <motion.line key={i} x1={24 + dx} y1={24 + dy} x2={24 + dx * 2.5} y2={24 + dy * 2.5}
            stroke="#F87171" strokeWidth="2" strokeLinecap="round"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 + i * 0.1 }}
          />
        ))}
      </svg>
    ),
    size: "medium",
  },
  {
    id: "domain",
    title: "Free Domain Name",
    desc: "Get a free domain for the first year on eligible plans. Register your identity online.",
    stat: "Free",
    statSuffix: "",
    statLabel: "1st Year Domain",
    color: "#FACC15",
    bg: "rgba(250,204,21,0.08)",
    border: "rgba(250,204,21,0.25)",
    glow: "rgba(250,204,21,0.2)",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
        <motion.circle cx="24" cy="24" r="18" stroke="#FACC15" strokeWidth="2.5"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1.4 }}
        />
        <motion.ellipse cx="24" cy="24" rx="8" ry="18" stroke="#FACC15" strokeWidth="1.5"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: 0.3 }}
        />
        <motion.line x1="6" y1="20" x2="42" y2="20" stroke="#FACC15" strokeWidth="1.5"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
        />
        <motion.line x1="6" y1="28" x2="42" y2="28" stroke="#FACC15" strokeWidth="1.5"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        />
      </svg>
    ),
    size: "medium",
  },
  {
    id: "cpanel",
    title: "cPanel Control Panel",
    desc: "Industry-standard management dashboard makes deploying and managing sites effortless.",
    stat: "1",
    statSuffix: "-Click",
    statLabel: "App Installer",
    color: "#22D3EE",
    bg: "rgba(34,211,238,0.08)",
    border: "rgba(34,211,238,0.25)",
    glow: "rgba(34,211,238,0.2)",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
        <motion.rect x="6" y="6" width="16" height="16" rx="3" stroke="#22D3EE" strokeWidth="2"
          fill="rgba(34,211,238,0.1)"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 0.1, type: "spring" }}
        />
        <motion.rect x="26" y="6" width="16" height="16" rx="3" stroke="#22D3EE" strokeWidth="2"
          fill="rgba(34,211,238,0.1)"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
        />
        <motion.rect x="6" y="26" width="16" height="16" rx="3" stroke="#22D3EE" strokeWidth="2"
          fill="rgba(34,211,238,0.1)"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
        />
        <motion.rect x="26" y="26" width="16" height="16" rx="3" stroke="#22D3EE" strokeWidth="2"
          fill="rgba(34,211,238,0.1)"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: "spring" }}
        />
      </svg>
    ),
    size: "medium",
  },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={`relative rounded-2xl p-5 flex flex-col gap-3 cursor-default overflow-hidden group transition-all duration-300 ${
        feature.size === "large" ? "md:col-span-2 md:row-span-2" : ""
      }`}
      style={{
        background: feature.bg,
        border: `1px solid ${hovered ? feature.border : "rgba(255,255,255,0.06)"}`,
        boxShadow: hovered ? `0 0 30px ${feature.glow}, 0 8px 32px rgba(0,0,0,0.4)` : "0 4px 16px rgba(0,0,0,0.2)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
      }}
    >
      {/* Top corner glow */}
      <div
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle, ${feature.glow} 0%, transparent 70%)` }}
      />

      {/* Icon + stat row */}
      <div className="flex items-start justify-between gap-3">
        <div
          className="w-12 h-12 shrink-0 rounded-xl p-2.5 flex items-center justify-center"
          style={{ background: `${feature.bg}`, border: `1px solid ${feature.border}` }}
        >
          {feature.icon}
        </div>

        {/* Animated stat */}
        <div className="text-right shrink-0">
          <div className="font-display font-extrabold text-2xl leading-none" style={{ color: feature.color }}>
            {feature.id === "uptime" || feature.id === "speed" || feature.id === "backup" || feature.id === "ddos" || feature.id === "support" || feature.id === "cpanel" ? (
              <><AnimatedCounter to={parseFloat(feature.stat)} suffix={feature.statSuffix} decimals={feature.id === "uptime" ? 1 : 0} /></>
            ) : (
              <>{feature.stat}{feature.statSuffix}</>
            )}
          </div>
          <div className="text-[10px] font-semibold uppercase tracking-wider mt-0.5" style={{ color: feature.color, opacity: 0.65 }}>
            {feature.statLabel}
          </div>
        </div>
      </div>

      {/* Text */}
      <div>
        <h3 className="font-display font-bold text-white text-base mb-1.5 group-hover:translate-x-0.5 transition-transform">
          {feature.title}
        </h3>
        <p className="text-[#94A3B8] text-sm leading-relaxed font-medium">
          {feature.desc}
        </p>
      </div>

      {/* Bottom color bar that appears on hover */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 rounded-b-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${feature.color}, transparent)` }}
        initial={{ width: "0%" }}
        animate={{ width: hovered ? "100%" : "0%" }}
        transition={{ duration: 0.4 }}
      />
    </motion.div>
  );
}

export function Features() {
  return (
    <section className="py-16 bg-[#080E1B] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(56,177,237,1) 1px, transparent 1px), linear-gradient(90deg, rgba(56,177,237,1) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#38b1ed]/6 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#38b1ed]/10 border border-[#38b1ed]/20 text-[#38b1ed] text-xs font-bold uppercase tracking-widest mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#38b1ed] animate-pulse" />
            Core Platform Features
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-display font-extrabold text-white mb-4 leading-tight"
          >
            Everything You Need to{" "}
            <span className="relative inline-block">
              <span className="text-gradient">Succeed Online</span>
              <motion.svg
                viewBox="0 0 200 10"
                className="absolute -bottom-1 left-0 w-full"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <path
                  d="M2 6 Q50 2 100 6 Q150 10 198 6"
                  fill="none"
                  stroke="#38b1ed"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </motion.svg>
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-[#94A3B8] font-medium leading-relaxed"
          >
            Enterprise-grade tools built for performance, security, and ease of use — all included in every plan.
          </motion.p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-fr">
          {/* Large card: LiteSpeed */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 lg:row-span-2"
          >
            <LargeFeatureCard feature={features[0]} />
          </motion.div>

          {/* Rest of cards */}
          {features.slice(1).map((feature, i) => (
            <FeatureCard key={feature.id} feature={feature} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function LargeFeatureCard({ feature }: { feature: typeof features[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-2xl p-6 flex flex-col h-full overflow-hidden cursor-default transition-all duration-300"
      style={{
        background: feature.bg,
        border: `1px solid ${hovered ? feature.border : "rgba(255,255,255,0.08)"}`,
        boxShadow: hovered
          ? `0 0 50px ${feature.glow}, 0 16px 48px rgba(0,0,0,0.5)`
          : "0 4px 24px rgba(0,0,0,0.3)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
      }}
    >
      {/* Glow blob */}
      <div
        className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full pointer-events-none transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle, ${feature.glow} 0%, transparent 70%)`,
          opacity: hovered ? 0.6 : 0.2,
        }}
      />

      {/* Animated icon — large */}
      <div
        className="w-20 h-20 rounded-2xl p-4 mb-5 relative overflow-hidden"
        style={{ background: `${feature.bg}`, border: `1px solid ${feature.border}` }}
      >
        {feature.icon}
        {/* Orbit ring */}
        <motion.div
          className="absolute inset-0 rounded-2xl border opacity-40"
          style={{ borderColor: feature.color }}
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <h3 className="font-display font-extrabold text-white text-2xl mb-3">
        {feature.title}
      </h3>
      <p className="text-[#94A3B8] text-sm leading-relaxed mb-6 font-medium">
        {feature.desc}
      </p>

      {/* Big animated stat */}
      <div className="mt-auto">
        <div
          className="text-7xl font-display font-black tracking-tighter leading-none mb-1"
          style={{ color: feature.color }}
        >
          <AnimatedCounter to={5} suffix="×" />
        </div>
        <div className="text-sm font-bold uppercase tracking-widest" style={{ color: feature.color, opacity: 0.65 }}>
          {feature.statLabel}
        </div>

        {/* Speed comparison bars */}
        <div className="mt-5 space-y-2.5">
          {[
            { label: "Ajhoster (LiteSpeed)", pct: 100, color: feature.color },
            { label: "Standard Apache", pct: 20, color: "rgba(255,255,255,0.2)" },
          ].map((bar, i) => (
            <div key={i}>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span style={{ color: i === 0 ? feature.color : "#64748B" }}>{bar.label}</span>
                {i === 0 && <span style={{ color: feature.color }}>5× Speed</span>}
              </div>
              <div className="w-full h-2 bg-white/8 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: bar.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${bar.pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.2 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom gradient bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 rounded-b-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${feature.color}, transparent)` }}
        initial={{ width: "0%" }}
        animate={{ width: hovered ? "100%" : "30%" }}
        transition={{ duration: 0.5 }}
      />
    </div>
  );
}
