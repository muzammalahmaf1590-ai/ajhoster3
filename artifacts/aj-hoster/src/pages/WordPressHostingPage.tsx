import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Check, LayoutTemplate, ArrowRight, Star, Zap, Shield, RefreshCw, Code2, ChevronRight, Lock, Globe, BarChart3, Database, MonitorCheck } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";

const fadeUp = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0 } };
const fadeIn = { hidden: { opacity: 0 }, visible: { opacity: 1 } };

function Hero() {
  const { content } = useContent();
  const h = content.wordpressHosting.hero;
  return (
    <section className="min-h-[88vh] bg-[#080E1B] flex items-center relative overflow-hidden pt-28">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "linear-gradient(rgba(167,139,250,1) 1px,transparent 1px),linear-gradient(90deg,rgba(167,139,250,1) 1px,transparent 1px)", backgroundSize: "50px 50px" }} />
        <div className="absolute top-1/3 left-1/4 w-[900px] h-[500px] rounded-full opacity-10" style={{ background: "radial-gradient(ellipse,#A78BFA 0%,transparent 70%)", filter: "blur(100px)" }} />
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute top-20 right-40 w-64 h-64 rounded-full border border-purple-500/10" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" /> {h.badge}
            </motion.div>
            <motion.h1 variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-black text-white leading-tight mb-5">
              {h.title1}<br /><span style={{ background: "linear-gradient(135deg,#A78BFA,#EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{h.title2}</span>
            </motion.h1>
            <motion.p variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.2 }} className="text-[#94A3B8] text-base mb-7 max-w-lg leading-relaxed">{h.subtitle}</motion.p>
            <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.3 }} className="flex flex-wrap gap-3 mb-8">
              <a href={h.primaryLink} className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white hover:scale-105 transition-all shadow-lg shadow-purple-500/20" style={{ background: "linear-gradient(135deg,#7C3AED,#EC4899)" }}>
                <LayoutTemplate className="w-4 h-4" /> {h.primaryText} <ArrowRight className="w-4 h-4" />
              </a>
              <a href={h.secondaryLink} className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-purple-400 border border-purple-500/30 hover:bg-purple-500/10 transition-all">{h.secondaryText}</a>
            </motion.div>
            <motion.div variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.4 }} className="grid grid-cols-2 gap-2 max-w-md">
              {h.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-[#94A3B8]">
                  <Check className="w-3.5 h-3.5 text-purple-400 shrink-0" strokeWidth={2.5} /> {feat}
                </div>
              ))}
            </motion.div>
          </div>
          <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.35, duration: 0.6 }} className="relative hidden lg:block">
            <div className="rounded-2xl overflow-hidden border border-purple-500/20 shadow-2xl shadow-purple-500/10" style={{ background: "linear-gradient(135deg,#0D1526,#080E1B)" }}>
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400/60" /><div className="w-3 h-3 rounded-full bg-yellow-400/60" /><div className="w-3 h-3 rounded-full bg-green-400/60" />
                </div>
                <span className="text-xs text-[#64748B]">WordPress Dashboard</span>
                <span className="text-xs text-purple-400 font-bold">v6.7</span>
              </div>
              <div className="p-6 space-y-3">
                {[
                  { label: "Page Speed Score", val: "98/100", color: "#10B981", pct: 98 },
                  { label: "LiteSpeed Cache", val: "Active", color: "#A78BFA", pct: 100 },
                  { label: "SSL Certificate", val: "A+ Grade", color: "#60A5FA", pct: 100 },
                  { label: "Core Web Vitals", val: "All Green", color: "#10B981", pct: 95 },
                ].map((s, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + i * 0.12 }}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-[#94A3B8]">{s.label}</span>
                      <span className="font-bold" style={{ color: s.color }}>{s.val}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5">
                      <motion.div className="h-full rounded-full" style={{ background: s.color }} initial={{ width: 0 }} animate={{ width: `${s.pct}%` }} transition={{ delay: 1 + i * 0.12, duration: 1, ease: "easeOut" }} />
                    </div>
                  </motion.div>
                ))}
                <div className="pt-2 flex gap-3 text-[10px]">
                  {["✓ Malware Free", "✓ Auto Updated", "✓ Daily Backup"].map((t, i) => (
                    <motion.span key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 + i * 0.1 }} className="px-2 py-1 rounded-full text-purple-400 border border-purple-500/20">{t}</motion.span>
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
    <section ref={ref} className="py-20 bg-[#050810] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.p variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="text-purple-400 text-xs font-bold uppercase tracking-widest mb-3">Speed Benchmark</motion.p>
            <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.1 }} className="text-3xl md:text-4xl font-black text-white mb-5">
              Your WordPress Site Loads in <span style={{ background: "linear-gradient(135deg,#A78BFA,#EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Under 1 Second</span>
            </motion.h2>
            <motion.p variants={fadeIn} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.2 }} className="text-[#64748B] leading-relaxed mb-6">LiteSpeed Cache combined with NVMe SSD storage and HTTP/3 puts your WordPress site in the top 1% for speed globally. Google rewards fast sites with higher search rankings.</motion.p>
            <motion.div variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.3 }} className="space-y-3">
              {[{ label: "Time to First Byte (TTFB)", val: "< 80ms" }, { label: "Largest Contentful Paint (LCP)", val: "< 1.2s" }, { label: "Google PageSpeed Score", val: "95–100" }].map((s, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-white/5" style={{ background: "rgba(13,21,38,0.6)" }}>
                  <span className="text-sm text-[#94A3B8]">{s.label}</span>
                  <span className="text-sm font-black text-purple-400">{s.val}</span>
                </div>
              ))}
            </motion.div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Traditional Shared Host", ttfb: "850ms", score: "62", pct: 62, color: "#EF4444" },
              { label: "Ajhoster WordPress", ttfb: "78ms", score: "98", pct: 98, color: "#A78BFA" },
            ].map((host, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.3 + i * 0.15 }}
                className="p-6 rounded-2xl border text-center" style={{ background: "rgba(13,21,38,0.8)", borderColor: `${host.color}30` }}>
                <div className="text-xs text-[#64748B] mb-3 font-medium">{host.label}</div>
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                    <motion.circle cx="18" cy="18" r="15.9" fill="none" stroke={host.color} strokeWidth="3" strokeLinecap="round"
                      strokeDasharray={`${host.pct} 100`} initial={{ strokeDasharray: "0 100" }} animate={inView ? { strokeDasharray: `${host.pct} 100` } : {}} transition={{ delay: 0.8 + i * 0.2, duration: 1.2, ease: "easeOut" }} />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-black" style={{ color: host.color }}>{host.score}</span>
                  </div>
                </div>
                <div className="text-xs text-[#64748B]">PageSpeed Score</div>
                <div className="text-xs font-bold mt-1" style={{ color: host.color }}>TTFB: {host.ttfb}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Plans() {
  const { content } = useContent();
  const { plansSection, plans } = content.wordpressHosting;
  const [annual, setAnnual] = useState(false);
  return (
    <section id="wp-plans" className="py-24 bg-[#080E1B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-purple-400 text-xs font-bold uppercase tracking-widest mb-3">Pricing</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-3xl md:text-5xl font-black text-white mb-4">{plansSection.title}</motion.h2>
          <motion.p variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-[#64748B] max-w-xl mx-auto mb-8">{plansSection.subtitle}</motion.p>
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.25 }} className="inline-flex items-center bg-[#0D1526] border border-white/10 rounded-xl p-1.5 gap-1">
            <button onClick={() => setAnnual(false)} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${!annual ? "bg-purple-600 text-white" : "text-[#64748B] hover:text-white"}`}>Monthly</button>
            <button onClick={() => setAnnual(true)} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${annual ? "bg-purple-600 text-white" : "text-[#64748B] hover:text-white"}`}>
              Annual {!annual && <span className="text-xs text-green-400 font-bold">Save 30%</span>}
            </button>
          </motion.div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="rounded-2xl overflow-hidden relative flex flex-col"
              style={plan.highlight ? { background: "linear-gradient(160deg,#16073A,#0A0522)", border: "1px solid rgba(167,139,250,0.4)", boxShadow: "0 24px 60px rgba(167,139,250,0.15)", transform: "scale(1.04)", zIndex: 10 } : { background: "rgba(13,21,38,0.8)", border: "1px solid rgba(255,255,255,0.07)" }}>
              {plan.highlight && <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: "linear-gradient(90deg,#7C3AED,#EC4899)" }} />}
              <div className="p-6 flex flex-col flex-1">
                {plan.highlight && <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-purple-500/15 text-purple-400 text-[10px] font-black uppercase tracking-wider mb-3 w-fit"><Star className="w-3 h-3" /> Most Popular</div>}
                <h3 className="text-white font-black text-xl mb-1">{plan.name}</h3>
                <p className="text-[#64748B] text-xs mb-5">{plan.tagline}</p>
                <div className="mb-6">
                  {plan.priceMonthly === null ? <div className="text-2xl font-black text-white">Custom</div> : (
                    <>
                      <span className="text-4xl font-black text-white">${annual && plan.priceAnnual !== null ? plan.priceAnnual : plan.priceMonthly}</span>
                      <span className="text-[#64748B] text-xs ml-1">/mo</span>
                      {annual && plan.priceAnnual !== null && <div className="text-green-400 text-xs font-bold mt-1">Billed annually · Save 30%</div>}
                    </>
                  )}
                </div>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {plan.features.map((feat, fi) => (
                    <li key={fi} className="flex items-center gap-2 text-xs text-[#94A3B8]">
                      <Check className="w-3.5 h-3.5 text-purple-400 shrink-0" strokeWidth={2.5} /> {feat}
                    </li>
                  ))}
                </ul>
                <a href={plan.link} className="block w-full py-3 rounded-xl font-bold text-sm text-center transition-all hover:scale-105"
                  style={plan.highlight ? { background: "linear-gradient(135deg,#7C3AED,#EC4899)", color: "#fff" } : { border: "1px solid rgba(167,139,250,0.3)", color: "#A78BFA" }}>
                  {plan.cta} <ChevronRight className="inline w-3.5 h-3.5 ml-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WPFeatures() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const features = [
    { icon: Zap, title: "LiteSpeed Cache Plugin", desc: "The most powerful WordPress cache plugin, pre-installed and pre-configured. Automated cache warming keeps pages served in milliseconds.", color: "#A78BFA" },
    { icon: RefreshCw, title: "Auto WordPress Updates", desc: "Core, plugin, and theme updates are applied automatically overnight. Tested in staging first so nothing breaks on your live site.", color: "#10B981" },
    { icon: MonitorCheck, title: "Staging Environment", desc: "Clone your site to a staging URL in one click. Test changes safely before pushing to production — no risk of breaking anything live.", color: "#60A5FA" },
    { icon: Shield, title: "WordPress Malware Scanning", desc: "Daily malware scans powered by ImunifyAV detect infections before they cause damage. One-click cleanup included.", color: "#EC4899" },
    { icon: Database, title: "WP-CLI Access", desc: "Run WP-CLI commands directly from your server SSH session — bulk update plugins, manage databases, and run migrations at scale.", color: "#F59E0B" },
    { icon: Code2, title: "PHP 8.3 Optimized", desc: "WordPress runs on the latest PHP 8.3 with OPcache enabled, JIT compilation, and WordPress-tuned php.ini settings.", color: "#A78BFA" },
    { icon: Lock, title: "Free SSL + HTTP/3", desc: "Auto-renewing SSL with HTTP/3 (QUIC) protocol support. Modern browsers load your WordPress site faster than ever.", color: "#10B981" },
    { icon: Globe, title: "Cloudflare CDN Integrated", desc: "All WordPress hosting plans include free Cloudflare CDN, delivering your media files from 275+ edge locations globally.", color: "#60A5FA" },
  ];
  return (
    <section ref={ref} className="py-24 bg-[#050810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.p variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="text-purple-400 text-xs font-bold uppercase tracking-widest mb-3">WordPress-First Features</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.1 }} className="text-3xl md:text-5xl font-black text-white mb-4">
            Optimized from the<br /><span style={{ background: "linear-gradient(135deg,#A78BFA,#EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Ground Up for WordPress</span>
          </motion.h2>
          <motion.p variants={fadeIn} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.2 }} className="text-[#64748B] max-w-2xl mx-auto">Every configuration decision — from PHP tuning to caching layers — was made specifically to make WordPress fly.</motion.p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: i * 0.07 }}
              className="p-6 rounded-2xl border border-white/5 hover:border-purple-500/25 transition-all group" style={{ background: "rgba(13,21,38,0.6)" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" style={{ background: `${f.color}15` }}>
                <f.icon className="w-6 h-6" style={{ color: f.color }} />
              </div>
              <h3 className="text-white font-bold text-sm mb-2">{f.title}</h3>
              <p className="text-[#64748B] text-xs leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PreInstalledTools() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const tools = [
    { name: "LiteSpeed Cache", type: "Performance", color: "#A78BFA" },
    { name: "Wordfence Security", type: "Security", color: "#EC4899" },
    { name: "UpdraftPlus", type: "Backups", color: "#10B981" },
    { name: "WP Rocket", type: "Performance", color: "#60A5FA" },
    { name: "Yoast SEO", type: "SEO", color: "#F59E0B" },
    { name: "WooCommerce", type: "eCommerce", color: "#A78BFA" },
    { name: "Elementor", type: "Page Builder", color: "#EC4899" },
    { name: "Jetpack", type: "Utilities", color: "#10B981" },
    { name: "W3 Total Cache", type: "Performance", color: "#60A5FA" },
    { name: "Contact Form 7", type: "Forms", color: "#F59E0B" },
    { name: "WP-CLI", type: "Developer Tool", color: "#A78BFA" },
    { name: "Softaculous", type: "Auto-Installer", color: "#EC4899" },
  ];
  return (
    <section ref={ref} className="py-24 bg-[#080E1B] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(167,139,250,0.05) 0%, transparent 60%)" }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <motion.p variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="text-purple-400 text-xs font-bold uppercase tracking-widest mb-3">Pre-Installed Toolkit</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.1 }} className="text-3xl md:text-5xl font-black text-white mb-4">
            The Best WordPress<br /><span style={{ background: "linear-gradient(135deg,#A78BFA,#EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Plugins Ready to Go</span>
          </motion.h2>
          <motion.p variants={fadeIn} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.2 }} className="text-[#64748B] max-w-xl mx-auto">Access the complete WordPress ecosystem — 400+ auto-install apps via Softaculous, plus our curated performance and security plugins pre-configured.</motion.p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {tools.map((t, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: i * 0.05 }}
              whileHover={{ y: -3, scale: 1.02 }}
              className="p-4 rounded-xl border border-white/5 hover:border-purple-500/25 transition-all flex items-center gap-3" style={{ background: "rgba(13,21,38,0.7)" }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-sm font-black" style={{ background: `${t.color}20`, color: t.color }}>
                {t.name.charAt(0)}
              </div>
              <div>
                <div className="text-white text-xs font-bold">{t.name}</div>
                <div className="text-[10px] text-[#64748B]">{t.type}</div>
              </div>
            </motion.div>
          ))}
        </div>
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
    <section ref={ref} className="py-28 bg-[#050810] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, rgba(167,139,250,0.09) 0%, transparent 70%)" }} />
      <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
        <motion.div variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold uppercase tracking-widest mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" /> WordPress Live in 5 Minutes
        </motion.div>
        <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.1 }} className="text-3xl md:text-5xl font-black text-white mb-5">{c.title}</motion.h2>
        <motion.p variants={fadeIn} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.2 }} className="text-[#64748B] mb-10 text-lg">{c.subtitle}</motion.p>
        <motion.div variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={c.primaryLink} className="flex items-center justify-center gap-2 px-9 py-4 rounded-xl font-bold text-sm text-white hover:scale-105 transition-all shadow-lg shadow-purple-500/25" style={{ background: "linear-gradient(135deg,#7C3AED,#EC4899)" }}>
            <LayoutTemplate className="w-4 h-4" /> {c.primaryText}
          </a>
          <a href={c.secondaryLink} className="flex items-center justify-center gap-2 px-9 py-4 rounded-xl font-bold text-sm text-purple-400 border border-purple-500/30 hover:bg-purple-500/10 transition-all">{c.secondaryText}</a>
        </motion.div>
        <motion.div variants={fadeIn} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.45 }} className="mt-8 flex flex-wrap justify-center gap-6 text-xs text-[#475569] font-medium">
          {["✅ 30-Day Money-Back", "⚡ LiteSpeed Cache", "🔒 Auto Updates", "💬 WordPress Experts", "🚀 1-Click Install"].map((t, i) => <span key={i}>{t}</span>)}
        </motion.div>
      </div>
    </section>
  );
}

export default function WordPressHostingPage() {
  return (
    <div className="min-h-screen bg-[#080E1B] flex flex-col font-sans">
      <TopBar /><Navbar />
      <main className="flex-1"><Hero /><SpeedBenchmark /><Plans /><WPFeatures /><PreInstalledTools /><CTA /></main>
      <Footer />
    </div>
  );
}
