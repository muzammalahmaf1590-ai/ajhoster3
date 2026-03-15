import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Check, Zap, ArrowRight, Star, Shield, Globe, HardDrive, Headphones, RotateCcw, Server, ChevronRight, TrendingUp, Clock, Users, Sparkles } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };

const C = "#00C2C8";
const C2 = "#00E0E6";

function Hero() {
  const { content } = useContent();
  const h = content.sharedHosting.hero;
  return (
    <section className="min-h-screen bg-[#020509] flex items-center relative overflow-hidden pt-24">
      {/* Mesh gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 left-1/4 w-[600px] h-[600px] rounded-full" style={{ background: `radial-gradient(circle, ${C}40 0%, transparent 70%)`, filter: "blur(60px)" }} />
        <motion.div animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full" style={{ background: `radial-gradient(circle, #0EA5E940 0%, transparent 70%)`, filter: "blur(80px)" }} />
        <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)`, backgroundSize: "32px 32px" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 60%, #020509 100%)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8 text-xs font-bold uppercase tracking-widest"
              style={{ background: `linear-gradient(135deg, ${C}20, ${C}08)`, border: `1px solid ${C}40`, color: C, boxShadow: `0 0 20px ${C}15` }}>
              <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: C }} /><span className="relative inline-flex rounded-full h-2 w-2" style={{ background: C }} /></span>
              {h.badge}
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">
              {h.title1}<br />
              <span className="relative">
                <span style={{ background: `linear-gradient(135deg, ${C}, ${C2}, #22d3ee)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{h.title2}</span>
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-[#94A3B8] text-lg mb-8 max-w-lg leading-relaxed">{h.subtitle}</motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-10">
              <a href={h.primaryLink}
                className="group relative flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm text-black overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${C}, ${C2})`, boxShadow: `0 0 30px ${C}50` }}>
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.15), transparent)" }} />
                <Zap className="w-4 h-4" /> {h.primaryText} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href={h.secondaryLink} className="flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm transition-all hover:bg-white/5"
                style={{ border: `1px solid rgba(255,255,255,0.12)`, color: "#CBD5E1" }}>
                {h.secondaryText}
              </a>
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-2.5 max-w-sm">
              {h.features.map((f, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-[#64748B]">
                  <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0" style={{ background: `${C}20` }}>
                    <Check className="w-2.5 h-2.5" style={{ color: C }} strokeWidth={3} />
                  </div>
                  {f}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Premium dashboard mockup */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="hidden lg:block">
            <div className="relative">
              <div className="absolute -inset-1 rounded-3xl" style={{ background: `linear-gradient(135deg, ${C}50, transparent, #0EA5E930)`, filter: "blur(1px)" }} />
              <div className="relative rounded-3xl overflow-hidden" style={{ background: "linear-gradient(135deg, rgba(13,21,38,0.95), rgba(5,8,16,0.98))", backdropFilter: "blur(20px)", border: `1px solid rgba(255,255,255,0.08)` }}>
                {/* Window chrome */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F57]" /><div className="w-3 h-3 rounded-full bg-[#FEBC2E]" /><div className="w-3 h-3 rounded-full bg-[#28C840]" />
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-lg text-xs text-[#64748B]" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    🔒 dashboard.ajhoster.com
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /><span className="text-[10px] text-green-400 font-bold">LIVE</span>
                  </div>
                </div>
                {/* Stats grid */}
                <div className="p-5 grid grid-cols-3 gap-3 border-b border-white/5">
                  {[{ v: "99.99%", l: "Uptime", c: "#10B981" }, { v: "98ms", l: "Response", c: C }, { v: "A+", l: "SSL Grade", c: "#A78BFA" }].map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 + i * 0.1 }}
                      className="text-center p-3 rounded-xl" style={{ background: `${s.c}10`, border: `1px solid ${s.c}25` }}>
                      <div className="text-xl font-black" style={{ color: s.c }}>{s.v}</div>
                      <div className="text-[10px] text-[#475569] mt-0.5">{s.l}</div>
                    </motion.div>
                  ))}
                </div>
                {/* Site list */}
                <div className="p-5 space-y-2.5">
                  {[{ d: "mybusiness.com", ms: "0.3s", status: "Online" }, { d: "techblog.net", ms: "0.4s", status: "Online" }, { d: "mystore.io", ms: "0.2s", status: "Online" }].map((site, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 + i * 0.12 }}
                      className="flex items-center justify-between p-3 rounded-xl group cursor-pointer transition-all hover:bg-white/5"
                      style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-green-400 shadow-lg shadow-green-400/50" />
                        <span className="text-sm text-white font-medium">{site.d}</span>
                        <span className="text-xs px-1.5 py-0.5 rounded-full text-green-400 bg-green-400/10 font-medium">{site.status}</span>
                      </div>
                      <span className="text-xs font-bold" style={{ color: C }}>{site.ms}</span>
                    </motion.div>
                  ))}
                </div>
                {/* Progress bars */}
                <div className="px-5 pb-5 space-y-3">
                  {[{ l: "Bandwidth Used", v: "24 GB / 100 GB", p: 24, c: C }, { l: "Storage Used", v: "12 GB / 50 GB", p: 24, c: "#10B981" }].map((bar, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs mb-1.5"><span className="text-[#64748B]">{bar.l}</span><span style={{ color: bar.c }} className="font-bold">{bar.v}</span></div>
                      <div className="h-1.5 rounded-full bg-white/5">
                        <motion.div className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${bar.c}, ${bar.c}80)` }}
                          initial={{ width: 0 }} animate={{ width: `${bar.p}%` }} transition={{ delay: 1.4 + i * 0.2, duration: 1.2, ease: "easeOut" }} />
                      </div>
                    </div>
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

function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const stats = [
    { icon: TrendingUp, value: "99.9%", label: "Uptime SLA", sub: "Guaranteed" },
    { icon: Zap, value: "< 100ms", label: "Response Time", sub: "LiteSpeed Powered" },
    { icon: Users, value: "500K+", label: "Websites Hosted", sub: "Globally" },
    { icon: Clock, value: "5 Min", label: "Setup Time", sub: "Instant Activation" },
  ];
  return (
    <section ref={ref} className="py-6 relative" style={{ background: "linear-gradient(135deg, #050810, #020509)" }}>
      <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, transparent, ${C}08, transparent)` }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: "rgba(255,255,255,0.05)", borderRadius: "24px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.05)" }}>
          {stats.map((s, i) => (
            <motion.div key={i} variants={fadeUp}
              className="flex items-center gap-4 p-6 lg:p-8 group hover:bg-white/[0.02] transition-colors"
              style={{ background: "rgba(5,8,16,0.95)" }}>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                style={{ background: `linear-gradient(135deg, ${C}25, ${C}08)`, border: `1px solid ${C}30`, boxShadow: `0 0 20px ${C}15` }}>
                <s.icon className="w-5 h-5" style={{ color: C }} />
              </div>
              <div>
                <div className="text-2xl font-black text-white">{s.value}</div>
                <div className="text-sm font-semibold text-[#94A3B8]">{s.label}</div>
                <div className="text-[10px] text-[#475569]">{s.sub}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Plans() {
  const { content } = useContent();
  const { plansSection, plans } = content.sharedHosting;
  const [annual, setAnnual] = useState(false);
  return (
    <section id="shared-plans" className="py-28" style={{ background: "linear-gradient(180deg, #020509 0%, #04090F 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5"
            style={{ background: `${C}12`, border: `1px solid ${C}25`, color: C }}>
            <Sparkles className="w-3 h-3" /> Transparent Pricing
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">{plansSection.title}</motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] max-w-xl mx-auto text-lg mb-8">{plansSection.subtitle}</motion.p>
          <motion.div variants={fadeUp} className="inline-flex items-center p-1 rounded-2xl gap-1" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            {["Monthly", "Annual"].map((label, i) => (
              <button key={i} onClick={() => setAnnual(i === 1)} className="relative px-6 py-2.5 rounded-xl text-sm font-bold transition-all">
                {((i === 0 && !annual) || (i === 1 && annual)) && (
                  <motion.div layoutId="planTab" className="absolute inset-0 rounded-xl" style={{ background: `linear-gradient(135deg, ${C}, ${C2})` }} />
                )}
                <span className="relative z-10" style={{ color: ((i === 0 && !annual) || (i === 1 && annual)) ? "#000" : "#64748B" }}>{label}</span>
                {i === 1 && !annual && <span className="relative z-10 ml-2 text-[10px] font-black text-green-400">-30%</span>}
              </button>
            ))}
          </motion.div>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} variants={fadeUp} whileHover={{ y: -6 }} className="relative rounded-3xl overflow-hidden flex flex-col group">
              {plan.highlight && (
                <div className="absolute -inset-0.5 rounded-3xl z-0" style={{ background: `linear-gradient(135deg, ${C}, ${C2}, #0EA5E9)`, opacity: 0.7 }} />
              )}
              <div className="relative z-10 flex flex-col flex-1 rounded-3xl overflow-hidden"
                style={plan.highlight
                  ? { background: "linear-gradient(160deg, #041A1A, #020E0E)", boxShadow: `0 30px 80px ${C}25` }
                  : { background: "rgba(10,16,30,0.9)", border: "1px solid rgba(255,255,255,0.06)" }}>
                {plan.highlight && (
                  <div className="text-center py-1.5 text-[11px] font-black uppercase tracking-widest" style={{ background: `linear-gradient(135deg, ${C}, ${C2})`, color: "#000" }}>
                    ⭐ Most Popular
                  </div>
                )}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-white font-black text-xl mb-1">{plan.name}</h3>
                  <p className="text-[#475569] text-xs mb-6">{plan.tagline}</p>
                  <div className="mb-6">
                    {plan.priceMonthly === null ? (
                      <div className="text-3xl font-black text-white">Custom</div>
                    ) : (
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
                        <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0" style={{ background: `${C}20` }}>
                          <Check className="w-2.5 h-2.5" style={{ color: C }} strokeWidth={3} />
                        </div>
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <a href={plan.link} className="block w-full py-3.5 rounded-2xl font-bold text-sm text-center transition-all hover:scale-[1.02]"
                    style={plan.highlight
                      ? { background: `linear-gradient(135deg, ${C}, ${C2})`, color: "#000", boxShadow: `0 8px 30px ${C}40` }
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

function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const features = [
    { icon: Zap, title: "LiteSpeed Web Server", desc: "Up to 9× faster than Apache with LSCache. Pre-configured for maximum WordPress and PHP performance from day one.", color: C, big: true },
    { icon: Shield, title: "Free SSL + HTTP/3", desc: "Auto-renewing SSL with HTTP/3 (QUIC). Modern encryption, faster loads.", color: "#10B981", big: false },
    { icon: HardDrive, title: "NVMe SSD Storage", desc: "3,000 MB/s read speeds — 20× faster than HDDs. Your site feels instant.", color: "#60A5FA", big: false },
    { icon: RotateCcw, title: "Daily Auto Backups", desc: "30-day snapshots with one-click restore. Your data is always safe.", color: "#A78BFA", big: false },
    { icon: Globe, title: "Global CDN Included", desc: "Cloudflare CDN across 275+ edge locations — zero extra cost. Your visitors get the nearest copy every time.", color: "#F59E0B", big: true },
    { icon: Server, title: "cPanel Control Panel", desc: "Industry-leading panel for emails, DNS, databases. Intuitive for everyone.", color: "#EC4899", big: false },
    { icon: Headphones, title: "24/7 Expert Support", desc: "Real humans via live chat, avg 3 min response. We're always here.", color: C, big: false },
    { icon: Check, title: "One-Click Installs", desc: "400+ apps via Softaculous: WordPress, Joomla, OpenCart and more.", color: "#10B981", big: false },
  ];
  return (
    <section ref={ref} className="py-28" style={{ background: "linear-gradient(180deg, #04090F 0%, #020509 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="text-center mb-16">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5" style={{ background: `${C}12`, border: `1px solid ${C}25`, color: C }}>
            <Server className="w-3 h-3" /> Enterprise Features
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
            Everything to <span style={{ background: `linear-gradient(135deg, ${C}, ${C2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Succeed Online</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] max-w-2xl mx-auto text-lg">Enterprise-grade technology in an affordable plan. No hidden fees, no compromises on speed or security.</motion.p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-auto">
          {features.map((f, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -4, scale: 1.01 }}
              className={`relative group overflow-hidden rounded-3xl p-7 ${f.big ? "md:col-span-2" : ""}`}
              style={{ background: "linear-gradient(135deg, rgba(10,16,30,0.95), rgba(5,8,16,0.9))", border: "1px solid rgba(255,255,255,0.06)", boxShadow: "0 4px 24px rgba(0,0,0,0.3)" }}>
              {/* Hover glow */}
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

function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const steps = [
    { num: "01", title: "Choose Your Plan", desc: "Pick the plan that fits your needs. Upgrade anytime — no downtime, no drama.", icon: Server },
    { num: "02", title: "Instant Provisioning", desc: "Your cPanel account, SSL, and DNS records are set up in under 5 minutes automatically.", icon: Zap },
    { num: "03", title: "Go Live Instantly", desc: "1-click WordPress install or upload via FTP. Your website is live and blazing fast.", icon: Globe },
  ];
  return (
    <section ref={ref} className="py-28 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #020509 0%, #040B14 100%)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full" style={{ background: `radial-gradient(ellipse, ${C}08 0%, transparent 70%)`, filter: "blur(40px)" }} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="text-center mb-16">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5" style={{ background: `${C}12`, border: `1px solid ${C}25`, color: C }}>Simple Setup</motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
            Live in <span style={{ background: `linear-gradient(135deg, ${C}, ${C2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>3 Easy Steps</span>
          </motion.h2>
        </motion.div>
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="grid lg:grid-cols-3 gap-6 relative">
          <div className="hidden lg:block absolute top-10 left-[calc(16.67%+28px)] right-[calc(16.67%+28px)] h-px" style={{ background: `linear-gradient(90deg, ${C}60, ${C2}60)` }} />
          {steps.map((s, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -6 }}
              className="relative group p-8 rounded-3xl overflow-hidden"
              style={{ background: "linear-gradient(135deg, rgba(10,16,30,0.95), rgba(5,8,16,0.9))", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `radial-gradient(circle at 50% 0%, ${C}10, transparent 60%)` }} />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-2xl" style={{ background: `linear-gradient(135deg, ${C}, ${C2})`, filter: "blur(8px)", opacity: 0.5 }} />
                    <div className="relative w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${C}30, ${C}10)`, border: `1px solid ${C}50` }}>
                      <s.icon className="w-7 h-7" style={{ color: C }} />
                    </div>
                  </div>
                  <span className="text-5xl font-black" style={{ color: `${C}20` }}>{s.num}</span>
                </div>
                <h3 className="text-white font-black text-xl mb-3">{s.title}</h3>
                <p className="text-[#64748B] leading-relaxed">{s.desc}</p>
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
  const c = content.sharedHosting.cta;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section ref={ref} className="py-28 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #040B14 0%, #020509 100%)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full" style={{ background: `radial-gradient(circle, ${C}25 0%, transparent 70%)`, filter: "blur(60px)" }} />
        <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
      </div>
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger}>
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-8"
            style={{ background: `${C}15`, border: `1px solid ${C}30`, color: C, boxShadow: `0 0 30px ${C}20` }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: C }} /> 30-Day Money-Back Guarantee
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">{c.title}</motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] mb-12 text-xl max-w-2xl mx-auto">{c.subtitle}</motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href={c.primaryLink} className="group relative flex items-center justify-center gap-2 px-10 py-4 rounded-2xl font-bold overflow-hidden"
              style={{ background: `linear-gradient(135deg, ${C}, ${C2})`, color: "#000", boxShadow: `0 0 40px ${C}50` }}>
              <span className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity" style={{ background: "white" }} />
              <Zap className="w-5 h-5" /> {c.primaryText}
            </a>
            <a href={c.secondaryLink} className="flex items-center justify-center gap-2 px-10 py-4 rounded-2xl font-bold transition-all hover:bg-white/5"
              style={{ border: "1px solid rgba(255,255,255,0.1)", color: "#94A3B8" }}>
              {c.secondaryText}
            </a>
          </motion.div>
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-8 text-sm text-[#475569]">
            {["✓ 30-Day Money-Back", "✓ Instant Setup", "✓ Free SSL", "✓ 24/7 Support", "✓ Free CDN"].map((t, i) => <span key={i} className="font-medium">{t}</span>)}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default function SharedHostingPage() {
  return (
    <div className="min-h-screen bg-[#020509] flex flex-col font-sans">
      <TopBar /><Navbar />
      <main className="flex-1"><Hero /><Stats /><Plans /><Features /><HowItWorks /><CTA /></main>
      <Footer />
    </div>
  );
}
