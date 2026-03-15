import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Check, LayoutTemplate, ArrowRight, Star, Zap, Shield, RefreshCw, Code2, ChevronRight, Lock, Globe, Database, MonitorCheck, Sparkles } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };
const P = "#A78BFA";
const P2 = "#EC4899";

function Hero() {
  const { content } = useContent();
  const h = content.wordpressHosting.hero;
  return (
    <section className="min-h-screen bg-[#020509] flex items-center relative overflow-hidden pt-24">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div animate={{ scale: [1, 1.25, 1], opacity: [0.12, 0.25, 0.12] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 left-1/3 w-[700px] h-[700px] rounded-full" style={{ background: `radial-gradient(circle, ${P}35 0%, transparent 70%)`, filter: "blur(70px)" }} />
        <motion.div animate={{ scale: [1.2, 1, 1.2], opacity: [0.08, 0.18, 0.08] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full" style={{ background: `radial-gradient(circle, ${P2}25 0%, transparent 70%)`, filter: "blur(80px)" }} />
        <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)`, backgroundSize: "32px 32px" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 60%, #020509 100%)" }} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8 text-xs font-bold uppercase tracking-widest"
              style={{ background: `linear-gradient(135deg, ${P}20, ${P}08)`, border: `1px solid ${P}40`, color: P, boxShadow: `0 0 20px ${P}15` }}>
              <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: P }} /><span className="relative inline-flex rounded-full h-2 w-2" style={{ background: P }} /></span>
              {h.badge}
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">
              {h.title1}<br />
              <span style={{ background: `linear-gradient(135deg, ${P}, ${P2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{h.title2}</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-[#94A3B8] text-lg mb-8 max-w-lg leading-relaxed">{h.subtitle}</motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-10">
              <a href={h.primaryLink} className="group relative flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm text-white overflow-hidden"
                style={{ background: `linear-gradient(135deg, #7C3AED, ${P2})`, boxShadow: `0 0 30px ${P}50` }}>
                <LayoutTemplate className="w-4 h-4" /> {h.primaryText} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href={h.secondaryLink} className="flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm hover:bg-white/5 transition-all"
                style={{ border: "1px solid rgba(255,255,255,0.12)", color: "#CBD5E1" }}>
                {h.secondaryText}
              </a>
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-2.5 max-w-sm">
              {h.features.map((f, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-[#64748B]">
                  <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0" style={{ background: `${P}20` }}>
                    <Check className="w-2.5 h-2.5" style={{ color: P }} strokeWidth={3} />
                  </div>
                  {f}
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="hidden lg:block">
            <div className="relative">
              <div className="absolute -inset-1 rounded-3xl" style={{ background: `linear-gradient(135deg, ${P}50, transparent, ${P2}30)`, filter: "blur(1px)" }} />
              <div className="relative rounded-3xl overflow-hidden" style={{ background: "rgba(5,8,16,0.97)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/5" style={{ background: "rgba(255,255,255,0.02)" }}>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F57]" /><div className="w-3 h-3 rounded-full bg-[#FEBC2E]" /><div className="w-3 h-3 rounded-full bg-[#28C840]" />
                  </div>
                  <span className="text-xs text-[#64748B]">WordPress Dashboard</span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: `${P}20`, color: P }}>v6.7</span>
                </div>
                <div className="p-5 grid grid-cols-2 gap-3 border-b border-white/5">
                  {[{ v: "98/100", l: "PageSpeed", c: "#10B981" }, { v: "< 1s", l: "Load Time", c: P }, { v: "A+", l: "SSL Grade", c: "#60A5FA" }, { v: "0", l: "Malware", c: P2 }].map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 + i * 0.1 }}
                      className="text-center p-3 rounded-xl" style={{ background: `${s.c}10`, border: `1px solid ${s.c}25` }}>
                      <div className="text-xl font-black" style={{ color: s.c }}>{s.v}</div>
                      <div className="text-[10px] text-[#475569] mt-0.5">{s.l}</div>
                    </motion.div>
                  ))}
                </div>
                <div className="p-5 space-y-3">
                  {[{ l: "LiteSpeed Cache", v: "Active · Warming", c: P }, { l: "SSL Certificate", v: "A+ Grade", c: "#10B981" }, { l: "Auto Updates", v: "Core · Plugins", c: "#60A5FA" }, { l: "Daily Backup", v: "Completed 2h ago", c: "#F59E0B" }].map((row, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 + i * 0.1 }}
                      className="flex items-center justify-between p-2.5 rounded-xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
                      <span className="text-sm text-[#64748B]">{row.l}</span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: `${row.c}15`, color: row.c }}>✓ {row.v}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SpeedBenchmark() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section ref={ref} className="py-24 relative" style={{ background: "linear-gradient(180deg, #020509 0%, #06030D 100%)" }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at 50% 50%, ${P}06, transparent 60%)` }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5" style={{ background: `${P}12`, border: `1px solid ${P}25`, color: P }}>
              <Zap className="w-3 h-3" /> Speed Benchmark
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-white mb-5 tracking-tight leading-tight">
              Your WordPress Site Loads in{" "}
              <span style={{ background: `linear-gradient(135deg, ${P}, ${P2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Under 1 Second</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[#64748B] leading-relaxed mb-8 text-lg">LiteSpeed Cache + NVMe SSD + HTTP/3 puts your WordPress site in the top 1% globally. Google rewards fast sites with higher search rankings.</motion.p>
            <motion.div variants={stagger} initial="hidden" animate={inView ? "visible" : "hidden"} className="space-y-3">
              {[{ label: "Time to First Byte (TTFB)", val: "< 80ms", c: "#10B981" }, { label: "Largest Contentful Paint (LCP)", val: "< 1.2s", c: P }, { label: "Google PageSpeed Score", val: "95–100", c: P2 }].map((s, i) => (
                <motion.div key={i} variants={fadeUp} className="flex items-center justify-between p-4 rounded-2xl group hover:bg-white/[0.02] transition-colors"
                  style={{ background: "rgba(10,16,30,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <span className="text-sm text-[#94A3B8]">{s.label}</span>
                  <span className="text-sm font-black px-3 py-1 rounded-xl" style={{ background: `${s.c}15`, color: s.c }}>{s.val}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {[
              { label: "Traditional Host", ttfb: "850ms", score: 62, c: "#EF4444" },
              { label: "Ajhoster WordPress", ttfb: "78ms", score: 98, c: P },
            ].map((host, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.3 + i * 0.15 }}
                className="relative overflow-hidden p-7 rounded-3xl text-center group"
                style={{ background: i === 1 ? `linear-gradient(135deg, rgba(30,10,50,0.95), rgba(10,5,20,0.9))` : "rgba(10,16,30,0.8)", border: `1px solid ${host.c}30`, boxShadow: i === 1 ? `0 20px 60px ${host.c}15` : "none" }}>
                {i === 1 && <div className="absolute -inset-0.5 rounded-3xl z-0" style={{ background: `linear-gradient(135deg, ${P}30, ${P2}30)`, opacity: 0.5, filter: "blur(1px)" }} />}
                <div className="relative z-10">
                  <div className="text-xs text-[#64748B] mb-4 font-medium">{host.label}</div>
                  <div className="relative w-28 h-28 mx-auto mb-4">
                    <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                      <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2.5" />
                      <motion.circle cx="18" cy="18" r="15.9" fill="none" stroke={host.c} strokeWidth="2.5" strokeLinecap="round"
                        strokeDasharray={`${host.score} 100`}
                        initial={{ strokeDasharray: "0 100" }} animate={inView ? { strokeDasharray: `${host.score} 100` } : {}}
                        transition={{ delay: 0.8 + i * 0.2, duration: 1.5, ease: "easeOut" }}
                        style={{ filter: `drop-shadow(0 0 6px ${host.c})` }} />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center flex-col">
                      <span className="text-3xl font-black" style={{ color: host.c }}>{host.score}</span>
                      <span className="text-[9px] text-[#475569] font-bold">/100</span>
                    </div>
                  </div>
                  <div className="text-xs text-[#64748B]">PageSpeed Score</div>
                  <div className="text-sm font-black mt-1" style={{ color: host.c }}>TTFB: {host.ttfb}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Plans() {
  const { content } = useContent();
  const { plansSection, plans } = content.wordpressHosting;
  const [annual, setAnnual] = useState(false);
  return (
    <section id="wp-plans" className="py-28" style={{ background: "linear-gradient(180deg, #06030D 0%, #020509 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5" style={{ background: `${P}12`, border: `1px solid ${P}25`, color: P }}>
            <Sparkles className="w-3 h-3" /> WordPress Plans
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">{plansSection.title}</motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] max-w-xl mx-auto text-lg mb-8">{plansSection.subtitle}</motion.p>
          <motion.div variants={fadeUp} className="inline-flex items-center p-1 rounded-2xl gap-1" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            {["Monthly", "Annual"].map((label, i) => (
              <button key={i} onClick={() => setAnnual(i === 1)} className="relative px-6 py-2.5 rounded-xl text-sm font-bold transition-all">
                {((i === 0 && !annual) || (i === 1 && annual)) && (
                  <motion.div layoutId="wpPlanTab" className="absolute inset-0 rounded-xl" style={{ background: `linear-gradient(135deg, #7C3AED, ${P2})` }} />
                )}
                <span className="relative z-10" style={{ color: ((i === 0 && !annual) || (i === 1 && annual)) ? "#fff" : "#64748B" }}>{label}</span>
                {i === 1 && !annual && <span className="relative z-10 ml-2 text-[10px] font-black text-green-400">-30%</span>}
              </button>
            ))}
          </motion.div>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} variants={fadeUp} whileHover={{ y: -6 }} className="relative rounded-3xl overflow-hidden flex flex-col group">
              {plan.highlight && <div className="absolute -inset-0.5 rounded-3xl z-0" style={{ background: `linear-gradient(135deg, #7C3AED, ${P2})`, opacity: 0.7 }} />}
              <div className="relative z-10 flex flex-col flex-1 rounded-3xl overflow-hidden"
                style={plan.highlight
                  ? { background: "linear-gradient(160deg, #16073A, #0A0520)", boxShadow: `0 30px 80px ${P}25` }
                  : { background: "rgba(10,16,30,0.9)", border: "1px solid rgba(255,255,255,0.06)" }}>
                {plan.highlight && (
                  <div className="text-center py-1.5 text-[11px] font-black uppercase tracking-widest" style={{ background: `linear-gradient(135deg, #7C3AED, ${P2})`, color: "#fff" }}>
                    ⭐ Most Popular
                  </div>
                )}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-white font-black text-xl mb-1">{plan.name}</h3>
                  <p className="text-[#475569] text-xs mb-6">{plan.tagline}</p>
                  <div className="mb-6">
                    {plan.priceMonthly === null ? <div className="text-3xl font-black text-white">Custom</div> : (
                      <div className="flex items-end gap-1">
                        <span className="text-5xl font-black text-white">${annual && plan.priceAnnual !== null ? plan.priceAnnual : plan.priceMonthly}</span>
                        <span className="text-[#475569] text-sm mb-2">/mo</span>
                      </div>
                    )}
                    {annual && plan.priceAnnual !== null && <div className="text-xs text-green-400 font-bold mt-1">Billed yearly · Save 30%</div>}
                  </div>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feat, fi) => (
                      <li key={fi} className="flex items-center gap-2.5 text-sm text-[#94A3B8]">
                        <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0" style={{ background: `${P}20` }}>
                          <Check className="w-2.5 h-2.5" style={{ color: P }} strokeWidth={3} />
                        </div>
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <a href={plan.link} className="block w-full py-3.5 rounded-2xl font-bold text-sm text-center transition-all hover:scale-[1.02]"
                    style={plan.highlight
                      ? { background: `linear-gradient(135deg, #7C3AED, ${P2})`, color: "#fff", boxShadow: `0 8px 30px ${P}40` }
                      : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#94A3B8" }}>
                    {plan.cta} <ChevronRight className="inline w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function WPFeatures() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const features = [
    { icon: Zap, title: "LiteSpeed Cache", desc: "The most powerful WordPress cache plugin pre-installed and pre-configured. Automated cache warming serves pages in milliseconds.", color: P, big: true },
    { icon: RefreshCw, title: "Auto WordPress Updates", desc: "Core, plugins, and themes updated overnight. Tested in staging first — nothing breaks live.", color: "#10B981", big: false },
    { icon: MonitorCheck, title: "Staging Environment", desc: "Clone your site to staging in one click. Test changes safely before going live.", color: "#60A5FA", big: false },
    { icon: Shield, title: "Malware Scanning", desc: "Daily ImunifyAV scans with one-click cleanup. Your WordPress is always clean.", color: P2, big: false },
    { icon: Code2, title: "PHP 8.3 Optimized", desc: "Latest PHP with OPcache, JIT compilation, and WordPress-tuned php.ini settings for maximum throughput.", color: "#F59E0B", big: true },
    { icon: Database, title: "WP-CLI Access", desc: "Run WP-CLI commands over SSH — bulk updates, migrations, database management.", color: P, big: false },
    { icon: Lock, title: "Free SSL + HTTP/3", desc: "Auto-renewing SSL with HTTP/3 (QUIC). Modern protocol, faster than ever.", color: "#10B981", big: false },
    { icon: Globe, title: "Cloudflare CDN", desc: "Built-in CDN across 275+ edge locations. Your media files served globally.", color: "#60A5FA", big: false },
  ];
  return (
    <section ref={ref} className="py-28" style={{ background: "linear-gradient(180deg, #020509 0%, #06030D 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="text-center mb-16">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5" style={{ background: `${P}12`, border: `1px solid ${P}25`, color: P }}>
            <LayoutTemplate className="w-3 h-3" /> WordPress-First Features
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
            Optimized from <span style={{ background: `linear-gradient(135deg, ${P}, ${P2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Ground Up</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] max-w-2xl mx-auto text-lg">Every configuration decision was made specifically to make WordPress fly. No generic hosting — 100% WordPress.</motion.p>
        </motion.div>
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -4, scale: 1.01 }}
              className={`relative group overflow-hidden rounded-3xl p-7 ${f.big ? "md:col-span-2" : ""}`}
              style={{ background: "linear-gradient(135deg, rgba(10,16,30,0.95), rgba(5,8,16,0.9))", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
                style={{ background: `radial-gradient(circle at 30% 30%, ${f.color}12, transparent 60%)` }} />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: `linear-gradient(135deg, ${f.color}25, ${f.color}08)`, border: `1px solid ${f.color}30`, boxShadow: `0 0 20px ${f.color}15` }}>
                  <f.icon className="w-6 h-6" style={{ color: f.color }} />
                </div>
                <h3 className="text-white font-black text-lg mb-2">{f.title}</h3>
                <p className="text-[#64748B] text-sm leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function PreInstalledTools() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const tools = [
    { name: "LiteSpeed Cache", type: "Performance", c: P }, { name: "Wordfence Security", type: "Security", c: P2 },
    { name: "UpdraftPlus", type: "Backups", c: "#10B981" }, { name: "WP Rocket", type: "Performance", c: "#60A5FA" },
    { name: "Yoast SEO", type: "SEO", c: "#F59E0B" }, { name: "WooCommerce", type: "eCommerce", c: P },
    { name: "Elementor", type: "Page Builder", c: P2 }, { name: "Jetpack", type: "Utilities", c: "#10B981" },
    { name: "W3 Total Cache", type: "Performance", c: "#60A5FA" }, { name: "Contact Form 7", type: "Forms", c: "#F59E0B" },
    { name: "WP-CLI", type: "Developer Tool", c: P }, { name: "Softaculous", type: "Auto-Installer", c: P2 },
  ];
  return (
    <section ref={ref} className="py-28 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #06030D 0%, #020509 100%)" }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at 50% 100%, ${P}06, transparent 60%)` }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="text-center mb-14">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5" style={{ background: `${P}12`, border: `1px solid ${P}25`, color: P }}>Pre-Installed Toolkit</motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
            Best WordPress Plugins <span style={{ background: `linear-gradient(135deg, ${P}, ${P2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Ready to Go</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] max-w-xl mx-auto text-lg">400+ auto-install apps via Softaculous, plus our curated performance and security suite pre-configured.</motion.p>
        </motion.div>
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {tools.map((t, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -4, scale: 1.02 }}
              className="relative group flex items-center gap-3.5 p-4 rounded-2xl overflow-hidden"
              style={{ background: "rgba(10,16,30,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400" style={{ background: `radial-gradient(circle at 0% 50%, ${t.c}10, transparent 60%)` }} />
              <div className="relative z-10 w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-sm font-black group-hover:scale-110 transition-transform"
                style={{ background: `linear-gradient(135deg, ${t.c}25, ${t.c}10)`, border: `1px solid ${t.c}25`, color: t.c }}>
                {t.name.charAt(0)}
              </div>
              <div className="relative z-10">
                <div className="text-white text-sm font-bold">{t.name}</div>
                <div className="text-[10px] text-[#475569]">{t.type}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function CTA() {
  const { content } = useContent();
  const c = content.wordpressHosting.cta;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section ref={ref} className="py-28 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #020509 0%, #06030D 100%)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.35, 0.2] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full" style={{ background: `radial-gradient(circle, ${P}20 0%, transparent 70%)`, filter: "blur(60px)" }} />
        <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
      </div>
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger}>
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-8"
            style={{ background: `${P}15`, border: `1px solid ${P}30`, color: P, boxShadow: `0 0 30px ${P}20` }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: P }} /> WordPress Live in 5 Minutes
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">{c.title}</motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] mb-12 text-xl max-w-2xl mx-auto">{c.subtitle}</motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href={c.primaryLink} className="group relative flex items-center justify-center gap-2 px-10 py-4 rounded-2xl font-bold text-white overflow-hidden"
              style={{ background: `linear-gradient(135deg, #7C3AED, ${P2})`, boxShadow: `0 0 40px ${P}50` }}>
              <LayoutTemplate className="w-5 h-5" /> {c.primaryText}
            </a>
            <a href={c.secondaryLink} className="flex items-center justify-center gap-2 px-10 py-4 rounded-2xl font-bold hover:bg-white/5 transition-all"
              style={{ border: "1px solid rgba(255,255,255,0.1)", color: "#94A3B8" }}>
              {c.secondaryText}
            </a>
          </motion.div>
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-8 text-sm text-[#475569]">
            {["✓ 30-Day Money-Back", "✓ LiteSpeed Cache", "✓ Auto Updates", "✓ WordPress Experts", "✓ 1-Click Install"].map((t, i) => <span key={i} className="font-medium">{t}</span>)}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default function WordPressHostingPage() {
  return (
    <div className="min-h-screen bg-[#020509] flex flex-col font-sans">
      <TopBar /><Navbar />
      <main className="flex-1"><Hero /><SpeedBenchmark /><Plans /><WPFeatures /><PreInstalledTools /><CTA /></main>
      <Footer />
    </div>
  );
}
