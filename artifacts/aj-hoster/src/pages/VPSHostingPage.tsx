import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Check, Cpu, ArrowRight, Globe, HardDrive, Zap, ChevronRight, Lock, Network, TerminalSquare, BarChart3, Database, Sparkles, GamepadIcon, Shield } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";
import { useCurrency } from "@/contexts/CurrencyContext";

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };
const B = "#60A5FA"; const B2 = "#818CF8";

function Hero() {
  const { content } = useContent();
  const h = content.vpsHosting.hero;
  return (
    <section className="min-h-screen bg-[#020509] flex items-center relative overflow-hidden pt-24">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div animate={{ scale:[1,1.2,1], opacity:[0.15,0.28,0.15] }} transition={{ duration:9, repeat:Infinity, ease:"easeInOut" }} className="absolute -top-40 right-1/4 w-[600px] h-[600px] rounded-full" style={{ background:`radial-gradient(circle,${B}35 0%,transparent 70%)`, filter:"blur(70px)" }}/>
        <motion.div animate={{ scale:[1.2,1,1.2], opacity:[0.1,0.18,0.1] }} transition={{ duration:11, repeat:Infinity, ease:"easeInOut", delay:3 }} className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full" style={{ background:`radial-gradient(circle,${B2}30 0%,transparent 70%)`, filter:"blur(80px)" }}/>
        <div className="absolute inset-0" style={{ backgroundImage:`radial-gradient(circle,rgba(255,255,255,0.03) 1px,transparent 1px)`, backgroundSize:"32px 32px" }}/>
        <div className="absolute inset-0" style={{ background:"linear-gradient(to bottom,transparent 60%,#020509 100%)" }}/>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8 text-xs font-bold uppercase tracking-widest" style={{ background:`linear-gradient(135deg,${B}20,${B}08)`, border:`1px solid ${B}40`, color:B, boxShadow:`0 0 20px ${B}15` }}>
              <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{background:B}}/><span className="relative inline-flex rounded-full h-2 w-2" style={{background:B}}/></span>{h.badge}
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">{h.title1}<br /><span style={{ background:`linear-gradient(135deg,${B},${B2},#a78bfa)`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>{h.title2}</span></motion.h1>
            <motion.p variants={fadeUp} className="text-[#94A3B8] text-lg mb-8 max-w-lg leading-relaxed">{h.subtitle}</motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-10">
              <a href={h.primaryLink} className="group relative flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm text-white overflow-hidden" style={{ background:`linear-gradient(135deg,#3B82F6,${B2})`, boxShadow:`0 0 30px ${B}50` }}>
                <Cpu className="w-4 h-4"/>{h.primaryText}<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform"/>
              </a>
              <a href={h.secondaryLink} className="flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm hover:bg-white/5 transition-all" style={{ border:"1px solid rgba(255,255,255,0.12)", color:"#CBD5E1" }}>{h.secondaryText}</a>
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-2.5 max-w-sm">
              {h.features.map((f,i)=>(<div key={i} className="flex items-center gap-2 text-sm text-[#64748B]"><div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0" style={{background:`${B}20`}}><Check className="w-2.5 h-2.5" style={{color:B}} strokeWidth={3}/></div>{f}</div>))}
            </motion.div>
          </motion.div>
          <motion.div initial={{ opacity:0, x:40 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.4, duration:0.8, ease:[0.22,1,0.36,1] }} className="hidden lg:block">
            <div className="relative"><div className="absolute -inset-1 rounded-3xl" style={{ background:`linear-gradient(135deg,${B}50,transparent,${B2}30)`, filter:"blur(1px)" }}/>
              <div className="relative rounded-3xl overflow-hidden font-mono text-sm" style={{ background:"rgba(5,8,16,0.97)", backdropFilter:"blur(20px)", border:"1px solid rgba(255,255,255,0.08)" }}>
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/5" style={{background:"rgba(255,255,255,0.02)"}}>
                  <div className="flex items-center gap-3"><Cpu className="w-4 h-4" style={{color:B}}/><span className="text-xs text-[#64748B]">VPS-2 — AMD EPYC · 4 vCPU · 8 GB DDR5</span></div>
                  <span className="text-[10px] font-bold px-2 py-1 rounded-full text-green-400" style={{ background:"rgba(16,185,129,0.1)", border:"1px solid rgba(16,185,129,0.2)" }}>● Active</span>
                </div>
                <div className="p-5 space-y-4">
                  {[{l:"CPU Usage",v:"12%",w:12,c:B},{l:"RAM",v:"3.2 / 8 GB",w:40,c:B2},{l:"Disk I/O",v:"1.8 GB/s",w:60,c:"#10B981"},{l:"Network",v:"340 Mbps",w:34,c:"#F59E0B"}].map((bar,i)=>(
                    <motion.div key={i} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.7+i*0.12}}>
                      <div className="flex justify-between mb-2 text-xs"><span className="text-[#64748B]">{bar.l}</span><span className="font-bold" style={{color:bar.c}}>{bar.v}</span></div>
                      <div className="h-1.5 rounded-full" style={{background:"rgba(255,255,255,0.05)"}}><motion.div className="h-full rounded-full" style={{background:`linear-gradient(90deg,${bar.c},${bar.c}80)`}} initial={{width:0}} animate={{width:`${bar.w}%`}} transition={{delay:1+i*0.12,duration:1.2,ease:"easeOut"}}/></div>
                    </motion.div>
                  ))}
                </div>
                <div className="px-5 pb-5 text-xs space-y-2" style={{ borderTop:"1px solid rgba(255,255,255,0.05)", paddingTop:"16px" }}>
                  {[{c:"#10B981",t:"root@vps:~# systemctl status nginx"},{c:"#10B981",t:"● nginx.service — active (running) since 2m"},{c:B,t:"$ uptime → up 247 days, load: 0.12, 0.08, 0.05"},{c:"#F59E0B",t:"$ df -h → 48G / 100G used (48%)"}].map((line,i)=>(
                    <motion.div key={i} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.5+i*0.15}} className="flex items-center gap-2"><span style={{color:line.c}}>›</span><span className="text-[#64748B]">{line.t}</span></motion.div>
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

function Performance() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const specs = [{label:"CPU Architecture",val:"AMD EPYC",badge:"Latest Gen",c:B},{label:"RAM Type",val:"DDR5",badge:"Ultra-Fast",c:B2},{label:"Storage",val:"NVMe SSD",badge:"3,000 MB/s",c:"#10B981"},{label:"Network Speed",val:"1 Gbps",badge:"Dedicated",c:"#F59E0B"},{label:"DDoS Shield",val:"20 Gbps",badge:"Included",c:"#EC4899"},{label:"Uptime SLA",val:"99.99%",badge:"Guaranteed",c:"#10B981"}];
  return (
    <section ref={ref} className="py-6" style={{background:"#020509"}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" animate={inView?"visible":"hidden"} variants={stagger} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px rounded-3xl overflow-hidden" style={{border:"1px solid rgba(255,255,255,0.05)"}}>
          {specs.map((s,i)=>(<motion.div key={i} variants={fadeUp} className="flex flex-col items-center text-center p-6 group hover:bg-white/[0.02] transition-colors" style={{background:"rgba(5,8,16,0.95)"}}><div className="text-2xl font-black text-white mb-1 group-hover:scale-105 transition-transform" style={{color:s.c}}>{s.val}</div><div className="text-[10px] font-bold px-2 py-0.5 rounded-full mb-1" style={{background:`${s.c}15`,color:s.c}}>{s.badge}</div><div className="text-[10px] text-[#475569]">{s.label}</div></motion.div>))}
        </motion.div>
      </div>
    </section>
  );
}

function Plans() {
  const { content } = useContent();
  const { formatPrice } = useCurrency();
  const { plansSection, plans } = content.vpsHosting;
  const [annual, setAnnual] = useState(false);
  return (
    <section id="vps-plans" className="py-28" style={{ background:"linear-gradient(180deg,#020509 0%,#040B16 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{once:true}} variants={stagger} className="text-center mb-14">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5" style={{ background:`${B}12`, border:`1px solid ${B}25`, color:B }}><Sparkles className="w-3 h-3"/>VPS Pricing</motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">{plansSection.title}</motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] max-w-xl mx-auto text-lg mb-8">{plansSection.subtitle}</motion.p>
          <motion.div variants={fadeUp} className="inline-flex items-center p-1 rounded-2xl gap-1" style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)" }}>
            {["Monthly","Annual"].map((label,i)=>(<button key={i} onClick={()=>setAnnual(i===1)} className="relative px-6 py-2.5 rounded-xl text-sm font-bold transition-all">{((i===0&&!annual)||(i===1&&annual))&&<motion.div layoutId="vpsPlanTab" className="absolute inset-0 rounded-xl" style={{background:`linear-gradient(135deg,#3B82F6,${B2})`}}/>}<span className="relative z-10" style={{color:((i===0&&!annual)||(i===1&&annual))?"#fff":"#64748B"}}>{label}</span>{i===1&&!annual&&<span className="relative z-10 ml-2 text-[10px] font-black text-green-400">-30%</span>}</button>))}
          </motion.div>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{once:true}} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {plans.map((plan,i)=>(
            <motion.div key={plan.name} variants={fadeUp} whileHover={{y:-6}} className="relative rounded-3xl overflow-hidden flex flex-col group">
              {plan.highlight&&<div className="absolute -inset-0.5 rounded-3xl z-0" style={{background:`linear-gradient(135deg,${B},${B2})`,opacity:0.7}}/>}
              <div className="relative z-10 flex flex-col flex-1 rounded-3xl overflow-hidden" style={plan.highlight?{background:"linear-gradient(160deg,#060E24,#020913)",boxShadow:`0 30px 80px ${B}25`}:{background:"rgba(10,16,30,0.9)",border:"1px solid rgba(255,255,255,0.06)"}}>
                {plan.highlight&&<div className="text-center py-1.5 text-[11px] font-black uppercase tracking-widest" style={{background:`linear-gradient(135deg,#3B82F6,${B2})`,color:"#fff"}}>⭐ Most Popular</div>}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-white font-black text-xl mb-1">{plan.name}</h3><p className="text-[#475569] text-xs mb-6">{plan.tagline}</p>
                  <div className="mb-6">{plan.priceMonthly===null?<div className="text-3xl font-black text-white">Custom</div>:<div className="flex items-end gap-1"><span className="text-5xl font-black text-white">{formatPrice(annual&&plan.priceAnnual!==null?plan.priceAnnual:(plan.priceMonthly??0))}</span><span className="text-[#475569] text-sm mb-2">/mo</span></div>}{annual&&plan.priceAnnual!==null&&<div className="text-xs text-green-400 font-bold mt-1">Billed yearly · Save 30%</div>}</div>
                  <ul className="space-y-3 mb-8 flex-1">{plan.features.map((feat,fi)=>(<li key={fi} className="flex items-center gap-2.5 text-sm text-[#94A3B8]"><div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0" style={{background:`${B}20`}}><Check className="w-2.5 h-2.5" style={{color:B}} strokeWidth={3}/></div>{feat}</li>))}</ul>
                  <a href={plan.link} className="block w-full py-3.5 rounded-2xl font-bold text-sm text-center transition-all hover:scale-[1.02]" style={plan.highlight?{background:`linear-gradient(135deg,#3B82F6,${B2})`,color:"#fff",boxShadow:`0 8px 30px ${B}40`}:{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.1)",color:"#94A3B8"}}>{plan.cta} <ChevronRight className="inline w-3.5 h-3.5"/></a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* UNIQUE: Horizontal specs dashboard — split left/right with large numbers on left, feature rows on right */
function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const bigSpecs = [
    { val:"99.99%", label:"Uptime SLA", c: B },
    { val:"NVMe", label:"Storage Type", c: B2 },
    { val:"AMD", label:"CPU Platform", c: "#10B981" },
    { val:"DDR5", label:"RAM Generation", c: "#F59E0B" },
  ];
  const featureRows = [
    { icon: TerminalSquare, title: "Full Root Access", desc: "SSH in as root, install anything, configure the kernel, run containers — complete freedom.", c: B },
    { icon: Network, title: "1 Gbps Dedicated Network", desc: "Unmetered ingress with 20 Gbps DDoS mitigation. Your server never slows under attack.", c: B2 },
    { icon: HardDrive, title: "NVMe SSD at 3,000 MB/s", desc: "Read speeds 20× faster than SAS drives — databases feel instantaneous.", c: "#10B981" },
    { icon: Lock, title: "CSF Firewall Included", desc: "ConfigServer Firewall hardened from day one. Automated threat blocking, brute-force detection.", c: "#EC4899" },
    { icon: Globe, title: "6 Global Data Centers", desc: "US, UK, Germany, Singapore, UAE, Pakistan — deploy near your users for lowest latency.", c: "#F59E0B" },
    { icon: BarChart3, title: "Scale in One Click", desc: "Upgrade CPU, RAM, or disk from your control panel in under 60 seconds. Zero migration.", c: B },
  ];
  return (
    <section ref={ref} className="py-28" style={{ background:"linear-gradient(180deg,#040B16 0%,#020509 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" animate={inView?"visible":"hidden"} variants={stagger} className="text-center mb-16">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5" style={{ background:`${B}12`, border:`1px solid ${B}25`, color:B }}><Cpu className="w-3 h-3"/>Server Specifications</motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">Enterprise Hardware, <span style={{ background:`linear-gradient(135deg,${B},${B2})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Developer Freedom</span></motion.h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Left: Big spec numbers */}
          <motion.div initial={{opacity:0,x:-30}} animate={inView?{opacity:1,x:0}:{}} transition={{duration:0.7,ease:[0.22,1,0.36,1]}} className="lg:col-span-2 rounded-3xl p-8 flex flex-col justify-between" style={{ background:"linear-gradient(135deg,rgba(10,16,30,0.95),rgba(5,8,16,0.9))", border:`1px solid ${B}20`, boxShadow:`0 20px 60px ${B}08` }}>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest mb-6" style={{color:B}}>Hardware Grade</div>
              <div className="grid grid-cols-2 gap-4">
                {bigSpecs.map((s,i)=>(
                  <motion.div key={i} initial={{opacity:0,scale:0.8}} animate={inView?{opacity:1,scale:1}:{}} transition={{delay:0.3+i*0.1}} className="p-5 rounded-2xl text-center" style={{ background:`${s.c}08`, border:`1px solid ${s.c}20` }}>
                    <div className="text-3xl font-black mb-1" style={{color:s.c}}>{s.val}</div>
                    <div className="text-[10px] text-[#475569] font-medium">{s.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="mt-6 p-4 rounded-2xl" style={{ background:`${B}08`, border:`1px solid ${B}15` }}>
              <div className="text-[10px] text-[#475569] uppercase tracking-widest mb-1">Network Guarantee</div>
              <div className="text-2xl font-black" style={{color:B}}>20 Gbps DDoS Shield</div>
              <div className="text-xs text-[#475569] mt-1">Always-on mitigation, no extra cost</div>
            </div>
          </motion.div>

          {/* Right: Feature rows */}
          <div className="lg:col-span-3 space-y-3">
            {featureRows.map((f,i)=>(
              <motion.div key={i} initial={{opacity:0,x:30}} animate={inView?{opacity:1,x:0}:{}} transition={{delay:0.15+i*0.1,duration:0.6,ease:[0.22,1,0.36,1]}} whileHover={{x:4}}
                className="flex items-center gap-5 p-5 rounded-2xl group cursor-default transition-all" style={{ background:"rgba(10,16,30,0.8)", border:"1px solid rgba(255,255,255,0.05)" }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform" style={{ background:`${f.c}15`, border:`1px solid ${f.c}25` }}>
                  <f.icon className="w-5 h-5" style={{color:f.c}}/>
                </div>
                <div className="flex-1">
                  <div className="text-white font-bold text-sm mb-0.5">{f.title}</div>
                  <div className="text-[#64748B] text-xs leading-relaxed">{f.desc}</div>
                </div>
                <div className="w-1.5 h-8 rounded-full shrink-0" style={{ background:`linear-gradient(180deg,${f.c},${f.c}30)` }}/>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* UNIQUE: One wide hero use case card + 5 smaller cards below */
function UseCases() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const featured = { icon: Globe, title: "High-Traffic Production Sites", desc: "Whether you're running a viral blog, a large e-commerce store, or a SaaS application — your dedicated vCPUs and guaranteed RAM mean traffic spikes don't slow you down. Serve millions of requests per month with sub-100ms response times, consistently.", color: B };
  const cases = [
    { icon: GamepadIcon, title: "Game Servers", desc: "Minecraft, CS2, Rust — full UDP port control, low-latency network.", color: "#10B981" },
    { icon: TerminalSquare, title: "Dev & Staging", desc: "Isolated environments with Docker, Node, Python, PHP — full control.", color: B2 },
    { icon: Database, title: "Database Servers", desc: "MySQL, Postgres, MongoDB with dedicated I/O and guaranteed IOPS.", color: "#F59E0B" },
    { icon: Shield, title: "VPN & Proxy", desc: "WireGuard, OpenVPN with static IP. Complete privacy infrastructure.", color: "#EC4899" },
    { icon: BarChart3, title: "Analytics Platforms", desc: "Self-host Matomo, Metabase with guaranteed CPU for large dataset jobs.", color: B },
  ];
  return (
    <section ref={ref} className="py-28 relative overflow-hidden" style={{ background:"linear-gradient(180deg,#020509 0%,#040B16 100%)" }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background:`radial-gradient(ellipse at 70% 50%,${B}06,transparent 60%)` }}/>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div initial="hidden" animate={inView?"visible":"hidden"} variants={stagger} className="text-center mb-14">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5" style={{ background:`${B}12`, border:`1px solid ${B}25`, color:B }}>Use Cases</motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">What Will You <span style={{ background:`linear-gradient(135deg,${B},${B2})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Build?</span></motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] max-w-2xl mx-auto text-lg">Every workload runs better with dedicated resources — no noisy neighbours, no shared queues.</motion.p>
        </motion.div>

        {/* Featured wide card */}
        <motion.div initial={{opacity:0,y:30}} animate={inView?{opacity:1,y:0}:{}} transition={{duration:0.7,ease:[0.22,1,0.36,1]}} whileHover={{y:-3}}
          className="group relative overflow-hidden rounded-3xl p-10 mb-5 flex flex-col lg:flex-row items-center gap-8"
          style={{ background:`linear-gradient(135deg,rgba(10,24,50,0.95),rgba(5,8,16,0.9))`, border:`1px solid ${B}30`, boxShadow:`0 20px 60px ${B}12` }}>
          <div className="absolute inset-0" style={{ background:`radial-gradient(circle at 20% 50%,${featured.color}10,transparent 60%)` }}/>
          <div className="relative z-10 flex items-center gap-6 shrink-0">
            <div className="w-24 h-24 rounded-3xl flex items-center justify-center" style={{ background:`linear-gradient(135deg,${featured.color}30,${featured.color}10)`, border:`2px solid ${featured.color}40`, boxShadow:`0 0 40px ${featured.color}25` }}>
              <featured.icon className="w-12 h-12" style={{color:featured.color}}/>
            </div>
          </div>
          <div className="relative z-10 flex-1">
            <div className="text-xs font-bold uppercase tracking-widest mb-2" style={{color:featured.color}}>⭐ Featured Use Case</div>
            <h3 className="text-white font-black text-3xl mb-3">{featured.title}</h3>
            <p className="text-[#94A3B8] leading-relaxed text-base max-w-2xl">{featured.desc}</p>
          </div>
          <a href="https://clientarea.ajhoster.com/index.php?rp=/store/vps-hosting" className="relative z-10 shrink-0 flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-white whitespace-nowrap hover:scale-105 transition-all"
            style={{ background:`linear-gradient(135deg,#3B82F6,${B2})`, boxShadow:`0 8px 30px ${B}40` }}>
            Deploy Now <ArrowRight className="w-4 h-4"/>
          </a>
        </motion.div>

        {/* 5 smaller cards */}
        <motion.div initial="hidden" animate={inView?"visible":"hidden"} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {cases.map((c,i)=>(
            <motion.div key={i} variants={fadeUp} whileHover={{y:-5}}
              className="group p-6 rounded-2xl transition-all" style={{ background:"rgba(10,16,30,0.8)", border:"1px solid rgba(255,255,255,0.06)" }}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" style={{ background:`radial-gradient(circle at 50% 0%,${c.color}10,transparent 60%)` }}/>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" style={{ background:`${c.color}15`, border:`1px solid ${c.color}25` }}>
                <c.icon className="w-5 h-5" style={{color:c.color}}/>
              </div>
              <h3 className="text-white font-black text-sm mb-2">{c.title}</h3>
              <p className="text-[#64748B] text-xs leading-relaxed">{c.desc}</p>
            </motion.div>
          ))}
        </motion.div>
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
    <section ref={ref} className="py-28 relative overflow-hidden" style={{ background:"linear-gradient(180deg,#040B16 0%,#020509 100%)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <motion.div animate={{ scale:[1,1.3,1], opacity:[0.2,0.4,0.2] }} transition={{ duration:8, repeat:Infinity, ease:"easeInOut" }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full" style={{ background:`radial-gradient(circle,${B}20 0%,transparent 70%)`, filter:"blur(60px)" }}/>
        <div className="absolute inset-0" style={{ backgroundImage:`radial-gradient(circle,rgba(255,255,255,0.03) 1px,transparent 1px)`, backgroundSize:"40px 40px" }}/>
      </div>
      {/* Terminal deploy card */}
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <motion.div initial="hidden" animate={inView?"visible":"hidden"} variants={stagger} className="text-center mb-12">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-8" style={{ background:`${B}15`, border:`1px solid ${B}30`, color:B }}><span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{background:B}}/>Deploy in Under 60 Seconds</motion.div>
          <motion.h2 variants={fadeUp} className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">{c.title}</motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] mb-10 text-xl max-w-2xl mx-auto">{c.subtitle}</motion.p>
        </motion.div>
        {/* Terminal snippet */}
        <motion.div initial={{opacity:0,y:20}} animate={inView?{opacity:1,y:0}:{}} transition={{delay:0.4,duration:0.7}} className="mb-10 rounded-2xl overflow-hidden font-mono text-sm mx-auto max-w-2xl" style={{ background:"rgba(5,8,16,0.98)", border:`1px solid ${B}25` }}>
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5"><div className="w-3 h-3 rounded-full bg-[#FF5F57]"/><div className="w-3 h-3 rounded-full bg-[#FEBC2E]"/><div className="w-3 h-3 rounded-full bg-[#28C840]"/><span className="text-[#475569] text-xs ml-2">terminal — ssh root@your-vps</span></div>
          <div className="p-5 space-y-2 text-xs">
            {[{c:"#10B981",t:"Connected to VPS-2 — AMD EPYC 4 vCPU / 8GB RAM"},{c:B,t:"$ apt update && apt upgrade -y"},{c:"#10B981",t:"✓ All packages up to date"},{c:B,t:"$ docker pull nginx && docker run -d -p 80:80 nginx"},{c:"#10B981",t:"✓ Container started — your site is live!"},{c:"#F59E0B",t:"$ uptime → 0 days, 0:02 — Brand new VPS, ready to go"}].map((line,i)=>(<div key={i} className="flex gap-2"><span style={{color:line.c}}>›</span><span className="text-[#64748B]">{line.t}</span></div>))}
          </div>
        </motion.div>
        <motion.div initial="hidden" animate={inView?"visible":"hidden"} variants={stagger}>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <a href={c.primaryLink} className="group relative flex items-center justify-center gap-2 px-10 py-4 rounded-2xl font-bold text-white overflow-hidden" style={{ background:`linear-gradient(135deg,#3B82F6,${B2})`, boxShadow:`0 0 40px ${B}50` }}><Cpu className="w-5 h-5"/>{c.primaryText}</a>
            <a href={c.secondaryLink} className="flex items-center justify-center gap-2 px-10 py-4 rounded-2xl font-bold hover:bg-white/5 transition-all" style={{ border:"1px solid rgba(255,255,255,0.1)", color:"#94A3B8" }}>{c.secondaryText}</a>
          </motion.div>
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-8 text-sm text-[#475569]">
            {["✓ Full Root Access","✓ Instant Deploy","✓ DDoS Protection","✓ 24/7 Support","✓ Scalable On-Demand"].map((t,i)=><span key={i} className="font-medium">{t}</span>)}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default function VPSHostingPage() {
  return (
    <div className="min-h-screen bg-[#020509] flex flex-col font-sans">
      <TopBar /><Navbar />
      <main className="flex-1"><Hero /><Performance /><Plans /><Features /><UseCases /><CTA /></main>
      <Footer />
    </div>
  );
}
