import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Check, Cpu, ArrowRight, Star, Shield, Globe, HardDrive, Zap, ChevronRight, Lock, Network, TerminalSquare, GamepadIcon, BarChart3, Database } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";

const fadeUp = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0 } };
const fadeIn = { hidden: { opacity: 0 }, visible: { opacity: 1 } };
const BLUE = "#60A5FA";
const PURPLE = "#818CF8";

function Hero() {
  const { content } = useContent();
  const h = content.vpsHosting.hero;
  return (
    <section className="min-h-[88vh] bg-[#080E1B] flex items-center relative overflow-hidden pt-28">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "linear-gradient(rgba(96,165,250,1) 1px,transparent 1px),linear-gradient(90deg,rgba(96,165,250,1) 1px,transparent 1px)", backgroundSize: "50px 50px" }} />
        <div className="absolute top-1/3 right-1/4 w-[900px] h-[500px] rounded-full opacity-10" style={{ background: "radial-gradient(ellipse,#60A5FA 0%,transparent 70%)", filter: "blur(100px)" }} />
        <motion.div animate={{ y: [-10, 10, -10] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute top-32 right-32 w-3 h-3 rounded-full bg-blue-400/40" />
        <motion.div animate={{ y: [10, -10, 10] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-40 left-40 w-2 h-2 rounded-full bg-purple-400/40" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" /> {h.badge}
            </motion.div>
            <motion.h1 variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-black text-white leading-tight mb-5">
              {h.title1}<br /><span style={{ background: `linear-gradient(135deg,${BLUE},${PURPLE})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{h.title2}</span>
            </motion.h1>
            <motion.p variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.2 }} className="text-[#94A3B8] text-base mb-7 max-w-lg leading-relaxed">{h.subtitle}</motion.p>
            <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.3 }} className="flex flex-wrap gap-3 mb-8">
              <a href={h.primaryLink} className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white hover:scale-105 transition-all shadow-lg shadow-blue-500/20" style={{ background: `linear-gradient(135deg,#3B82F6,${PURPLE})` }}>
                <Cpu className="w-4 h-4" /> {h.primaryText} <ArrowRight className="w-4 h-4" />
              </a>
              <a href={h.secondaryLink} className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-blue-400 border border-blue-500/30 hover:bg-blue-500/10 transition-all">{h.secondaryText}</a>
            </motion.div>
            <motion.div variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.4 }} className="grid grid-cols-2 gap-2 max-w-md">
              {h.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-[#94A3B8]">
                  <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" strokeWidth={2.5} /> {feat}
                </div>
              ))}
            </motion.div>
          </div>
          <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.35, duration: 0.6 }} className="relative hidden lg:block">
            <div className="rounded-2xl overflow-hidden border border-blue-500/20 shadow-2xl shadow-blue-500/10" style={{ background: "linear-gradient(135deg,#0D1526,#080E1B)" }}>
              <div className="flex items-center gap-2 px-5 py-3.5 border-b border-white/5">
                <Cpu className="w-4 h-4 text-blue-400" />
                <span className="text-xs text-[#94A3B8] font-mono">VPS-2 — AMD EPYC · 4 vCPU · 8 GB RAM</span>
              </div>
              <div className="p-6 font-mono text-xs space-y-2">
                {[
                  { label: "CPU Usage", val: "12%", w: 12 }, { label: "RAM Usage", val: "3.2 / 8 GB", w: 40 }, { label: "Disk I/O", val: "1.8 GB/s", w: 60 }, { label: "Network", val: "340 Mbps", w: 34 },
                ].map((s, i) => (
                  <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 + i * 0.12 }}>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#64748B]">{s.label}</span>
                      <span className="text-blue-400 font-bold">{s.val}</span>
                    </div>
                    <div className="h-1 rounded-full bg-white/5">
                      <motion.div className="h-full rounded-full" style={{ background: `linear-gradient(90deg,#3B82F6,${PURPLE})` }} initial={{ width: 0 }} animate={{ width: `${s.w}%` }} transition={{ delay: 1 + i * 0.12, duration: 1, ease: "easeOut" }} />
                    </div>
                  </motion.div>
                ))}
                <div className="pt-3 space-y-1.5 text-[#475569]">
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}><span className="text-green-400">✓</span> root@vps-2:~# systemctl status nginx</motion.div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}><span className="text-green-400">●</span> nginx.service — active (running)</motion.div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}><span className="text-blue-400">$</span> df -h → 48G / 100G used (48%)</motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Performance() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const specs = [
    { label: "CPU Architecture", val: "AMD EPYC", note: "Latest Gen" },
    { label: "RAM Type", val: "DDR5", note: "Ultra-Fast" },
    { label: "Storage", val: "NVMe SSD", note: "3,000 MB/s" },
    { label: "Network Speed", val: "1 Gbps", note: "Dedicated" },
    { label: "DDoS Protection", val: "20 Gbps", note: "Included" },
    { label: "Uptime SLA", val: "99.99%", note: "Guaranteed" },
  ];
  return (
    <section ref={ref} className="py-14 bg-[#050810] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {specs.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: i * 0.07 }}
              className="text-center p-5 rounded-2xl border border-white/5 hover:border-blue-500/25 transition-all" style={{ background: "rgba(13,21,38,0.6)" }}>
              <div className="text-xl font-black text-white mb-0.5">{s.val}</div>
              <div className="text-[10px] font-bold text-blue-400 mb-1">{s.note}</div>
              <div className="text-[10px] text-[#475569]">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Plans() {
  const { content } = useContent();
  const { plansSection, plans } = content.vpsHosting;
  const [annual, setAnnual] = useState(false);
  return (
    <section id="vps-plans" className="py-24 bg-[#080E1B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-3">Pricing</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-3xl md:text-5xl font-black text-white mb-4">{plansSection.title}</motion.h2>
          <motion.p variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-[#64748B] max-w-xl mx-auto mb-8">{plansSection.subtitle}</motion.p>
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.25 }} className="inline-flex items-center bg-[#0D1526] border border-white/10 rounded-xl p-1.5 gap-1">
            <button onClick={() => setAnnual(false)} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${!annual ? "bg-blue-500 text-white" : "text-[#64748B] hover:text-white"}`}>Monthly</button>
            <button onClick={() => setAnnual(true)} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${annual ? "bg-blue-500 text-white" : "text-[#64748B] hover:text-white"}`}>
              Annual {!annual && <span className="text-xs text-green-400 font-bold">Save 30%</span>}
            </button>
          </motion.div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="rounded-2xl overflow-hidden relative flex flex-col"
              style={plan.highlight ? { background: "linear-gradient(160deg,#060E24,#02091A)", border: "1px solid rgba(96,165,250,0.4)", boxShadow: "0 24px 60px rgba(96,165,250,0.15)", transform: "scale(1.04)", zIndex: 10 } : { background: "rgba(13,21,38,0.8)", border: "1px solid rgba(255,255,255,0.07)" }}>
              {plan.highlight && <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: `linear-gradient(90deg,#3B82F6,${PURPLE})` }} />}
              <div className="p-6 flex flex-col flex-1">
                {plan.highlight && <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-blue-500/15 text-blue-400 text-[10px] font-black uppercase tracking-wider mb-3 w-fit"><Star className="w-3 h-3" /> Most Popular</div>}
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
                      <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" strokeWidth={2.5} /> {feat}
                    </li>
                  ))}
                </ul>
                <a href={plan.link} className="block w-full py-3 rounded-xl font-bold text-sm text-center transition-all hover:scale-105"
                  style={plan.highlight ? { background: `linear-gradient(135deg,#3B82F6,${PURPLE})`, color: "#fff" } : { border: "1px solid rgba(96,165,250,0.3)", color: "#60A5FA" }}>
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
    { icon: TerminalSquare, title: "Full Root Access", desc: "Complete server control — install any software, configure the kernel, set up custom firewalls, anything you need.", color: BLUE },
    { icon: Cpu, title: "Dedicated vCPUs", desc: "Your CPU cores are never shared. Guaranteed resources mean consistent performance even under heavy load.", color: PURPLE },
    { icon: HardDrive, title: "NVMe SSD Storage", desc: "3,000 MB/s read speeds ensure your databases and applications respond instantly, no matter the workload.", color: "#10B981" },
    { icon: Network, title: "1 Gbps Network", desc: "Gigabit uplink with DDoS protection included. Handle massive traffic spikes without breaking a sweat.", color: "#F59E0B" },
    { icon: Globe, title: "Global Data Centers", desc: "Deploy in 6 locations worldwide — US, UK, Germany, Singapore, UAE, and Pakistan. Pick closest to your users.", color: "#EC4899" },
    { icon: Lock, title: "DDoS Protection", desc: "20 Gbps network-layer mitigation absorbs even the most aggressive distributed denial-of-service attacks.", color: BLUE },
    { icon: Shield, title: "Managed Firewalls", desc: "CSF/iptables firewall with automated rule management. Your server is hardened from the moment it deploys.", color: "#10B981" },
    { icon: BarChart3, title: "Instant Scalability", desc: "Upgrade your plan in seconds from your control panel. No downtime, no data migration required.", color: PURPLE },
  ];
  return (
    <section ref={ref} className="py-24 bg-[#050810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.p variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-3">Powerful Features</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.1 }} className="text-3xl md:text-5xl font-black text-white mb-4">
            Built for Developers<br /><span style={{ background: `linear-gradient(135deg,${BLUE},${PURPLE})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>& Enterprise Teams</span>
          </motion.h2>
          <motion.p variants={fadeIn} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.2 }} className="text-[#64748B] max-w-2xl mx-auto">Every VPS ships with enterprise hardware, a 99.99% uptime SLA, and the freedom to run anything on your stack.</motion.p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: i * 0.07 }}
              className="p-6 rounded-2xl border border-white/5 hover:border-white/15 transition-all group" style={{ background: "rgba(13,21,38,0.6)" }}>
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

function UseCases() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const cases = [
    { icon: Globe, title: "High-Traffic Websites", desc: "Serve millions of page views per month without throttling. Your dedicated resources never slow down under load.", color: BLUE },
    { icon: GamepadIcon, title: "Game Servers", desc: "Host Minecraft, CS2, Rust, or any game server with low-latency UDP support and full port configuration.", color: "#10B981" },
    { icon: TerminalSquare, title: "Development Environments", desc: "Spin up staging, dev, and production environments on the same server. Full Docker, Node, Python, and PHP support.", color: PURPLE },
    { icon: Database, title: "Database Servers", desc: "Run MySQL, PostgreSQL, MongoDB, or Redis with dedicated I/O and RAM allocation optimized for database workloads.", color: "#F59E0B" },
    { icon: Shield, title: "VPN & Proxy Servers", desc: "Deploy WireGuard or OpenVPN. Take full control of your privacy infrastructure with a static IP and root access.", color: "#EC4899" },
    { icon: BarChart3, title: "Analytics Platforms", desc: "Self-host Matomo, Metabase, or custom analytics stacks. Process large datasets with guaranteed CPU and RAM.", color: BLUE },
  ];
  return (
    <section ref={ref} className="py-24 bg-[#080E1B] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 70% 50%, rgba(96,165,250,0.04) 0%, transparent 60%)" }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <motion.p variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-3">Use Cases</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.1 }} className="text-3xl md:text-5xl font-black text-white mb-4">
            What Will You<br /><span style={{ background: `linear-gradient(135deg,${BLUE},${PURPLE})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Build on Your VPS?</span>
          </motion.h2>
          <motion.p variants={fadeIn} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.2 }} className="text-[#64748B] max-w-2xl mx-auto">From game servers to enterprise APIs, our VPS infrastructure handles every workload with rock-solid performance.</motion.p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="p-7 rounded-2xl border border-white/5 hover:border-blue-500/25 transition-all group cursor-default" style={{ background: "rgba(13,21,38,0.7)" }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform" style={{ background: `${c.color}12` }}>
                <c.icon className="w-7 h-7" style={{ color: c.color }} />
              </div>
              <h3 className="text-white font-black text-base mb-2">{c.title}</h3>
              <p className="text-[#64748B] text-sm leading-relaxed">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  const { content } = useContent();
  const c = content.vpsHosting.cta;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section ref={ref} className="py-28 bg-[#050810] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, rgba(96,165,250,0.09) 0%, transparent 70%)" }} />
      <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
        <motion.div variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" /> Deploy in Under 60 Seconds
        </motion.div>
        <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.1 }} className="text-3xl md:text-5xl font-black text-white mb-5">{c.title}</motion.h2>
        <motion.p variants={fadeIn} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.2 }} className="text-[#64748B] mb-10 text-lg">{c.subtitle}</motion.p>
        <motion.div variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={c.primaryLink} className="flex items-center justify-center gap-2 px-9 py-4 rounded-xl font-bold text-sm text-white hover:scale-105 transition-all shadow-lg shadow-blue-500/25" style={{ background: `linear-gradient(135deg,#3B82F6,${PURPLE})` }}>
            <Cpu className="w-4 h-4" /> {c.primaryText}
          </a>
          <a href={c.secondaryLink} className="flex items-center justify-center gap-2 px-9 py-4 rounded-xl font-bold text-sm text-blue-400 border border-blue-500/30 hover:bg-blue-500/10 transition-all">{c.secondaryText}</a>
        </motion.div>
        <motion.div variants={fadeIn} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.45 }} className="mt-8 flex flex-wrap justify-center gap-6 text-xs text-[#475569] font-medium">
          {["✅ Full Root Access", "⚡ Instant Deploy", "🔒 DDoS Protection", "💬 24/7 Support", "📈 Scalable On-Demand"].map((t, i) => <span key={i}>{t}</span>)}
        </motion.div>
      </div>
    </section>
  );
}

export default function VPSHostingPage() {
  return (
    <div className="min-h-screen bg-[#080E1B] flex flex-col font-sans">
      <TopBar /><Navbar />
      <main className="flex-1"><Hero /><Performance /><Plans /><Features /><UseCases /><CTA /></main>
      <Footer />
    </div>
  );
}
