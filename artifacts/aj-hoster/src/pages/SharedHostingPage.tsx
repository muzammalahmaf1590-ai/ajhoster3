import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Check, Zap, ArrowRight, Star, Shield, Globe, HardDrive, Headphones, RotateCcw, Server, ChevronRight, Users, TrendingUp, Clock } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";

const fadeUp = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0 } };
const fadeIn = { hidden: { opacity: 0 }, visible: { opacity: 1 } };

function Hero() {
  const { content } = useContent();
  const h = content.sharedHosting.hero;
  return (
    <section className="min-h-[88vh] bg-[#080E1B] flex items-center relative overflow-hidden pt-28">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "linear-gradient(rgba(0,194,200,1) 1px,transparent 1px),linear-gradient(90deg,rgba(0,194,200,1) 1px,transparent 1px)", backgroundSize: "50px 50px" }} />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] rounded-full opacity-10" style={{ background: "radial-gradient(ellipse,#00C2C8 0%,transparent 70%)", filter: "blur(100px)" }} />
        <motion.div animate={{ scale: [1, 1.08, 1], opacity: [0.04, 0.09, 0.04] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute top-20 right-20 w-72 h-72 rounded-full border border-[#00C2C8]/20" />
        <motion.div animate={{ scale: [1, 1.12, 1], opacity: [0.03, 0.07, 0.03] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute bottom-20 left-20 w-48 h-48 rounded-full border border-[#00C2C8]/15" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00C2C8]/10 border border-[#00C2C8]/20 text-[#00C2C8] text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00C2C8] animate-pulse" /> {h.badge}
            </motion.div>
            <motion.h1 variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.1, duration: 0.5 }} className="text-4xl md:text-6xl font-black text-white leading-tight mb-5">
              {h.title1}<br /><span style={{ background: "linear-gradient(135deg,#00C2C8,#00E0E6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{h.title2}</span>
            </motion.h1>
            <motion.p variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.2 }} className="text-[#94A3B8] text-base mb-7 max-w-lg leading-relaxed">{h.subtitle}</motion.p>
            <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.3 }} className="flex flex-wrap gap-3 mb-8">
              <a href={h.primaryLink} className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-black hover:scale-105 transition-all shadow-lg shadow-[#00C2C8]/20" style={{ background: "linear-gradient(135deg,#00C2C8,#00E0E6)" }}>
                <Zap className="w-4 h-4" /> {h.primaryText} <ArrowRight className="w-4 h-4" />
              </a>
              <a href={h.secondaryLink} className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-[#00C2C8] border border-[#00C2C8]/30 hover:bg-[#00C2C8]/10 transition-all">{h.secondaryText}</a>
            </motion.div>
            <motion.div variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.4 }} className="grid grid-cols-2 gap-2 max-w-md">
              {h.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-[#94A3B8]">
                  <Check className="w-3.5 h-3.5 text-[#00C2C8] shrink-0" strokeWidth={2.5} /> {feat}
                </div>
              ))}
            </motion.div>
          </div>
          <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.3, duration: 0.6 }} className="relative hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden border border-[#00C2C8]/20 shadow-2xl shadow-[#00C2C8]/10" style={{ background: "linear-gradient(135deg, #0D1526, #080E1B)" }}>
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-red-400/60" /><div className="w-3 h-3 rounded-full bg-yellow-400/60" /><div className="w-3 h-3 rounded-full bg-green-400/60" />
                <span className="text-xs text-[#64748B] ml-2">cPanel — ajhoster.com</span>
              </div>
              <div className="p-6 space-y-4">
                {[{ label: "Server Response Time", val: "98ms", pct: 92, color: "#00C2C8" }, { label: "Uptime This Month", val: "99.99%", pct: 99, color: "#10B981" }, { label: "NVMe Storage Used", val: "12 GB / 50 GB", pct: 24, color: "#60A5FA" }].map((s, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.15 }}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-[#94A3B8]">{s.label}</span>
                      <span className="font-bold" style={{ color: s.color }}>{s.val}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div className="h-full rounded-full" style={{ background: s.color }} initial={{ width: 0 }} animate={{ width: `${s.pct}%` }} transition={{ delay: 0.9 + i * 0.15, duration: 1, ease: "easeOut" }} />
                    </div>
                  </motion.div>
                ))}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  {[{ v: "50k+", l: "Requests/hr" }, { v: "0ms", l: "Downtime" }, { v: "A+", l: "SSL Grade" }].map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1 + i * 0.1 }} className="text-center p-3 rounded-xl border border-white/5" style={{ background: "rgba(0,194,200,0.05)" }}>
                      <div className="text-lg font-black text-[#00C2C8]">{s.v}</div>
                      <div className="text-[10px] text-[#64748B]">{s.l}</div>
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

function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const stats = [
    { icon: TrendingUp, value: "99.9%", label: "Uptime SLA", color: "#10B981" },
    { icon: Zap, value: "< 100ms", label: "Server Response", color: "#00C2C8" },
    { icon: Users, value: "500K+", label: "Websites Hosted", color: "#60A5FA" },
    { icon: Clock, value: "< 5 min", label: "Average Setup Time", color: "#A78BFA" },
  ];
  return (
    <section ref={ref} className="py-14 bg-[#050810] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl border border-white/5 hover:border-[#00C2C8]/20 transition-all group" style={{ background: "rgba(13,21,38,0.6)" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" style={{ background: `${s.color}15` }}>
                <s.icon className="w-6 h-6" style={{ color: s.color }} />
              </div>
              <div className="text-3xl font-black text-white mb-1">{s.value}</div>
              <div className="text-xs text-[#64748B] font-medium">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Plans() {
  const { content } = useContent();
  const { plansSection, plans } = content.sharedHosting;
  const [annual, setAnnual] = useState(false);
  return (
    <section id="shared-plans" className="py-24 bg-[#080E1B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-[#00C2C8] text-xs font-bold uppercase tracking-widest mb-3">Pricing</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-3xl md:text-5xl font-black text-white mb-4">{plansSection.title}</motion.h2>
          <motion.p variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-[#64748B] max-w-xl mx-auto mb-8">{plansSection.subtitle}</motion.p>
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.25 }} className="inline-flex items-center bg-[#0D1526] border border-white/10 rounded-xl p-1.5 gap-1">
            <button onClick={() => setAnnual(false)} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${!annual ? "bg-[#00C2C8] text-black" : "text-[#64748B] hover:text-white"}`}>Monthly</button>
            <button onClick={() => setAnnual(true)} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${annual ? "bg-[#00C2C8] text-black" : "text-[#64748B] hover:text-white"}`}>
              Annual {!annual && <span className="text-xs text-green-400 font-bold">Save 30%</span>}
            </button>
          </motion.div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="rounded-2xl overflow-hidden relative flex flex-col"
              style={plan.highlight ? { background: "linear-gradient(160deg,#041A1A,#020E0E)", border: "1px solid rgba(0,194,200,0.4)", boxShadow: "0 24px 60px rgba(0,194,200,0.15)", transform: "scale(1.04)", zIndex: 10 } : { background: "rgba(13,21,38,0.8)", border: "1px solid rgba(255,255,255,0.07)" }}>
              {plan.highlight && <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: "linear-gradient(90deg,#00C2C8,#00E0E6)" }} />}
              <div className="p-6 flex flex-col flex-1">
                {plan.highlight && <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#00C2C8]/15 text-[#00C2C8] text-[10px] font-black uppercase tracking-wider mb-3 w-fit"><Star className="w-3 h-3" /> Most Popular</div>}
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
                      <Check className="w-3.5 h-3.5 text-[#00C2C8] shrink-0" strokeWidth={2.5} /> {feat}
                    </li>
                  ))}
                </ul>
                <a href={plan.link} className="block w-full py-3 rounded-xl font-bold text-sm text-center transition-all hover:scale-105"
                  style={plan.highlight ? { background: "linear-gradient(135deg,#00C2C8,#00E0E6)", color: "#000" } : { border: "1px solid rgba(0,194,200,0.3)", color: "#00C2C8" }}>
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

function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const features = [
    { icon: Zap, title: "LiteSpeed Web Server", desc: "Up to 9× faster than Apache — LiteSpeed's LSCache plugin supercharges every page load out of the box.", color: "#00C2C8" },
    { icon: HardDrive, title: "NVMe SSD Storage", desc: "Pure NVMe solid-state drives deliver read speeds over 3,000 MB/s — 20× faster than traditional HDDs.", color: "#60A5FA" },
    { icon: Shield, title: "Free SSL Certificate", desc: "Every site gets an auto-renewing Let's Encrypt SSL certificate, keeping your visitors and Google happy.", color: "#10B981" },
    { icon: RotateCcw, title: "Daily Auto Backups", desc: "Your data is snapshotted every 24 hours and retained for 30 days. One-click restore in case of anything.", color: "#A78BFA" },
    { icon: Server, title: "cPanel Control Panel", desc: "Industry-leading cPanel makes managing domains, emails, files, and databases intuitive for anyone.", color: "#F59E0B" },
    { icon: Headphones, title: "24/7 Expert Support", desc: "Real humans — not bots — available via live chat and tickets around the clock. Average response: 3 minutes.", color: "#EC4899" },
    { icon: Globe, title: "Free CDN Integration", desc: "Cloudflare CDN is built-in, distributing your site across 275+ edge locations worldwide for global speed.", color: "#00C2C8" },
    { icon: Check, title: "One-Click WordPress", desc: "Install WordPress, Joomla, Drupal, or 400+ other apps in a single click via Softaculous auto-installer.", color: "#10B981" },
  ];
  return (
    <section ref={ref} className="py-24 bg-[#050810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.p variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="text-[#00C2C8] text-xs font-bold uppercase tracking-widest mb-3">Why Choose Shared Hosting</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.1 }} className="text-3xl md:text-5xl font-black text-white mb-4">
            Everything You Need to<br /><span style={{ background: "linear-gradient(135deg,#00C2C8,#00E0E6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Succeed Online</span>
          </motion.h2>
          <motion.p variants={fadeIn} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.2 }} className="text-[#64748B] max-w-2xl mx-auto">Enterprise-grade technology packed into an affordable shared plan — no compromise on quality, speed, or reliability.</motion.p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: i * 0.07 }}
              className="p-6 rounded-2xl border border-white/5 hover:border-white/15 transition-all group cursor-default" style={{ background: "rgba(13,21,38,0.6)" }}>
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

function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const steps = [
    { num: "01", title: "Choose Your Plan", desc: "Pick the shared hosting plan that matches your traffic, storage, and budget needs. Upgrade anytime as you grow.", icon: Server },
    { num: "02", title: "Launch in Minutes", desc: "Our automated setup provisions your cPanel account, SSL certificate, and DNS records in under 5 minutes.", icon: Zap },
    { num: "03", title: "Go Live Instantly", desc: "Install WordPress or any CMS in one click. Upload your files via FTP or the File Manager and you're live.", icon: Globe },
  ];
  return (
    <section ref={ref} className="py-24 bg-[#080E1B] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,194,200,0.04) 0%, transparent 65%)" }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.p variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="text-[#00C2C8] text-xs font-bold uppercase tracking-widest mb-3">Simple Setup</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.1 }} className="text-3xl md:text-5xl font-black text-white mb-4">
            Your Website Live in<br /><span style={{ background: "linear-gradient(135deg,#00C2C8,#00E0E6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>3 Easy Steps</span>
          </motion.h2>
        </div>
        <div className="grid lg:grid-cols-3 gap-8 relative">
          <div className="hidden lg:block absolute top-16 left-1/3 right-1/3 h-px" style={{ background: "linear-gradient(90deg, transparent, #00C2C8, transparent)" }} />
          {steps.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: i * 0.15 }}
              className="relative text-center p-8 rounded-2xl border border-white/5 hover:border-[#00C2C8]/25 transition-all group" style={{ background: "rgba(13,21,38,0.6)" }}>
              <motion.div whileHover={{ scale: 1.08, rotate: 5 }} className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-[#00C2C8]/20 group-hover:border-[#00C2C8]/50 transition-all" style={{ background: "rgba(0,194,200,0.08)" }}>
                <s.icon className="w-9 h-9 text-[#00C2C8]" />
              </motion.div>
              <div className="text-5xl font-black text-[#00C2C8]/15 mb-2 absolute top-6 right-6">{s.num}</div>
              <h3 className="text-white font-black text-lg mb-3">{s.title}</h3>
              <p className="text-[#64748B] text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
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
    <section ref={ref} className="py-28 bg-[#050810] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, rgba(0,194,200,0.09) 0%, transparent 70%)" }} />
      <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 30% 80%, rgba(0,194,200,0.04) 0%, transparent 50%)" }} />
      <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
        <motion.div variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00C2C8]/10 border border-[#00C2C8]/20 text-[#00C2C8] text-xs font-bold uppercase tracking-widest mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00C2C8] animate-pulse" /> 30-Day Money-Back Guarantee
        </motion.div>
        <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.1 }} className="text-3xl md:text-5xl font-black text-white mb-5">{c.title}</motion.h2>
        <motion.p variants={fadeIn} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.2 }} className="text-[#64748B] mb-10 text-lg">{c.subtitle}</motion.p>
        <motion.div variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={c.primaryLink} className="flex items-center justify-center gap-2 px-9 py-4 rounded-xl font-bold text-sm text-black hover:scale-105 transition-all shadow-lg shadow-[#00C2C8]/25" style={{ background: "linear-gradient(135deg,#00C2C8,#00E0E6)" }}>
            <Zap className="w-4 h-4" /> {c.primaryText}
          </a>
          <a href={c.secondaryLink} className="flex items-center justify-center gap-2 px-9 py-4 rounded-xl font-bold text-sm text-[#00C2C8] border border-[#00C2C8]/30 hover:bg-[#00C2C8]/10 transition-all">{c.secondaryText}</a>
        </motion.div>
        <motion.div variants={fadeIn} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.45 }} className="mt-8 flex flex-wrap justify-center gap-6 text-xs text-[#475569] font-medium">
          {["✅ 30-Day Money-Back", "⚡ Instant Setup", "🔒 Free SSL", "💬 24/7 Support", "🌐 Free CDN"].map((t, i) => <span key={i}>{t}</span>)}
        </motion.div>
      </div>
    </section>
  );
}

export default function SharedHostingPage() {
  return (
    <div className="min-h-screen bg-[#080E1B] flex flex-col font-sans">
      <TopBar /><Navbar />
      <main className="flex-1"><Hero /><Stats /><Plans /><Features /><HowItWorks /><CTA /></main>
      <Footer />
    </div>
  );
}
