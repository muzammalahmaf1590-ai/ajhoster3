import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Check, Briefcase, ArrowRight, Users, Settings, Globe, Shield, Zap, ChevronRight, BarChart3, Lock, DollarSign, Headphones, Package, TrendingUp, Sparkles } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };
const A = "#F59E0B"; const A2 = "#EF4444";

function Hero() {
  const { content } = useContent();
  const h = content.resellerHosting.hero;
  return (
    <section className="min-h-screen bg-[#020509] flex items-center relative overflow-hidden pt-24">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div animate={{ scale:[1,1.2,1], opacity:[0.12,0.25,0.12] }} transition={{ duration:9, repeat:Infinity, ease:"easeInOut" }} className="absolute -top-40 right-1/3 w-[700px] h-[700px] rounded-full" style={{ background:`radial-gradient(circle,${A}30 0%,transparent 70%)`, filter:"blur(80px)" }}/>
        <motion.div animate={{ scale:[1.2,1,1.2], opacity:[0.08,0.15,0.08] }} transition={{ duration:11, repeat:Infinity, ease:"easeInOut", delay:2 }} className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full" style={{ background:`radial-gradient(circle,${A2}20 0%,transparent 70%)`, filter:"blur(80px)" }}/>
        <div className="absolute inset-0" style={{ backgroundImage:`radial-gradient(circle,rgba(255,255,255,0.03) 1px,transparent 1px)`, backgroundSize:"32px 32px" }}/>
        <div className="absolute inset-0" style={{ background:"linear-gradient(to bottom,transparent 60%,#020509 100%)" }}/>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8 text-xs font-bold uppercase tracking-widest" style={{ background:`linear-gradient(135deg,${A}20,${A}08)`, border:`1px solid ${A}40`, color:A, boxShadow:`0 0 20px ${A}15` }}>
              <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{background:A}}/><span className="relative inline-flex rounded-full h-2 w-2" style={{background:A}}/></span>{h.badge}
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">{h.title1}<br /><span style={{ background:`linear-gradient(135deg,${A},${A2})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>{h.title2}</span></motion.h1>
            <motion.p variants={fadeUp} className="text-[#94A3B8] text-lg mb-8 max-w-lg leading-relaxed">{h.subtitle}</motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-10">
              <a href={h.primaryLink} className="group relative flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm text-black overflow-hidden" style={{ background:`linear-gradient(135deg,${A},${A2})`, boxShadow:`0 0 30px ${A}50` }}>
                <Briefcase className="w-4 h-4"/>{h.primaryText}<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform"/>
              </a>
              <a href={h.secondaryLink} className="flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm hover:bg-white/5 transition-all" style={{ border:"1px solid rgba(255,255,255,0.12)", color:"#CBD5E1" }}>{h.secondaryText}</a>
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-2.5 max-w-sm">
              {h.features.map((f,i)=>(<div key={i} className="flex items-center gap-2 text-sm text-[#64748B]"><div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0" style={{background:`${A}20`}}><Check className="w-2.5 h-2.5" style={{color:A}} strokeWidth={3}/></div>{f}</div>))}
            </motion.div>
          </motion.div>
          <motion.div initial={{ opacity:0, x:40 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.4, duration:0.8, ease:[0.22,1,0.36,1] }} className="hidden lg:block">
            <div className="relative"><div className="absolute -inset-1 rounded-3xl" style={{ background:`linear-gradient(135deg,${A}50,transparent,${A2}30)`, filter:"blur(1px)" }}/>
              <div className="relative rounded-3xl overflow-hidden" style={{ background:"rgba(5,8,16,0.97)", backdropFilter:"blur(20px)", border:"1px solid rgba(255,255,255,0.08)" }}>
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/5" style={{background:"rgba(255,255,255,0.02)"}}><div className="flex items-center gap-2.5"><Briefcase className="w-4 h-4" style={{color:A}}/><span className="text-xs text-[#64748B]">Reseller Dashboard</span></div><span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{background:`${A}15`,color:A}}>WHM / cPanel</span></div>
                <div className="p-5 grid grid-cols-2 gap-3 border-b border-white/5">
                  {[{v:"47",l:"Active Clients",c:A},{v:"$1,240",l:"Monthly Revenue",c:"#10B981"},{v:"100%",l:"Profit Yours",c:"#60A5FA"},{v:"Private",l:"Brand Label",c:A2}].map((s,i)=>(<motion.div key={i} initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} transition={{delay:0.8+i*0.1}} className="text-center p-3 rounded-xl" style={{background:`${s.c}10`,border:`1px solid ${s.c}25`}}><div className="text-xl font-black" style={{color:s.c}}>{s.v}</div><div className="text-[10px] text-[#475569] mt-0.5">{s.l}</div></motion.div>))}
                </div>
                <div className="p-5 space-y-3">
                  {[{l:"Active Client Accounts",v:"47 / 50",p:94,c:A},{l:"Disk Space",v:"62 / 100 GB",p:62,c:"#10B981"},{l:"Monthly Revenue",v:"$1,240 MRR",p:80,c:"#60A5FA"}].map((bar,i)=>(<motion.div key={i} initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} transition={{delay:0.9+i*0.12}}><div className="flex justify-between text-xs mb-1.5"><span className="text-[#64748B]">{bar.l}</span><span style={{color:bar.c}} className="font-bold">{bar.v}</span></div><div className="h-1.5 rounded-full" style={{background:"rgba(255,255,255,0.05)"}}><motion.div className="h-full rounded-full" style={{background:`linear-gradient(90deg,${bar.c},${bar.c}80)`}} initial={{width:0}} animate={{width:`${bar.p}%`}} transition={{delay:1.2+i*0.15,duration:1.2,ease:"easeOut"}}/></div></motion.div>))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const steps = [
    { num:"01", icon:Package, title:"Choose a Plan", desc:"Pick the reseller plan that fits your growth. Start small with 20 accounts and scale to unlimited.", color:A },
    { num:"02", icon:Settings, title:"Brand as Your Own", desc:"Upload your logo, set your company name in WHM, create custom packages, and set your own pricing in minutes.", color:A2 },
    { num:"03", icon:Users, title:"Onboard Your Clients", desc:"Create cPanel accounts for each client. They only see your brand — Ajhoster is completely invisible.", color:"#10B981" },
    { num:"04", icon:DollarSign, title:"Keep 100% Profit", desc:"Set your own prices, collect payments your way, keep everything. Bill monthly or annually — your rules.", color:"#60A5FA" },
  ];
  return (
    <section ref={ref} className="py-28" style={{ background:"linear-gradient(180deg,#020509 0%,#0A0602 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" animate={inView?"visible":"hidden"} variants={stagger} className="text-center mb-16">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5" style={{ background:`${A}12`, border:`1px solid ${A}25`, color:A }}>Getting Started</motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">Your Business Live in <span style={{ background:`linear-gradient(135deg,${A},${A2})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>4 Steps</span></motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] max-w-xl mx-auto text-lg">We handle all the infrastructure. You focus on winning clients and growing your recurring revenue.</motion.p>
        </motion.div>
        <motion.div initial="hidden" animate={inView?"visible":"hidden"} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s,i)=>(
            <motion.div key={i} variants={fadeUp} whileHover={{y:-6}} className="relative group p-8 rounded-3xl overflow-hidden" style={{ background:"linear-gradient(135deg,rgba(10,16,30,0.95),rgba(5,8,16,0.9))", border:"1px solid rgba(255,255,255,0.06)" }}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background:`radial-gradient(circle at 50% 0%,${s.color}12,transparent 60%)` }}/>
              <div className="absolute top-5 right-5 text-6xl font-black select-none" style={{ color:`${s.color}10` }}>{s.num}</div>
              <div className="relative z-10">
                <div className="relative mb-6"><div className="absolute inset-0 rounded-2xl" style={{ background:`linear-gradient(135deg,${s.color},${s.color}80)`, filter:"blur(10px)", opacity:0.4 }}/><div className="relative w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style={{ background:`linear-gradient(135deg,${s.color}30,${s.color}10)`, border:`1px solid ${s.color}40` }}><s.icon className="w-7 h-7" style={{color:s.color}}/></div></div>
                <h3 className="text-white font-black text-lg mb-3">{s.title}</h3>
                <p className="text-[#64748B] text-sm leading-relaxed">{s.desc}</p>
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
  const { plansSection, plans } = content.resellerHosting;
  const [annual, setAnnual] = useState(false);
  return (
    <section id="reseller-plans" className="py-28" style={{ background:"linear-gradient(180deg,#0A0602 0%,#020509 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{once:true}} variants={stagger} className="text-center mb-14">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5" style={{ background:`${A}12`, border:`1px solid ${A}25`, color:A }}><Sparkles className="w-3 h-3"/>Reseller Pricing</motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">{plansSection.title}</motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] max-w-xl mx-auto text-lg mb-8">{plansSection.subtitle}</motion.p>
          <motion.div variants={fadeUp} className="inline-flex items-center p-1 rounded-2xl gap-1" style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)" }}>
            {["Monthly","Annual"].map((label,i)=>(<button key={i} onClick={()=>setAnnual(i===1)} className="relative px-6 py-2.5 rounded-xl text-sm font-bold transition-all">{((i===0&&!annual)||(i===1&&annual))&&<motion.div layoutId="resellerPlanTab" className="absolute inset-0 rounded-xl" style={{background:`linear-gradient(135deg,${A},${A2})`}}/>}<span className="relative z-10" style={{color:((i===0&&!annual)||(i===1&&annual))?"#000":"#64748B"}}>{label}</span>{i===1&&!annual&&<span className="relative z-10 ml-2 text-[10px] font-black text-green-400">-30%</span>}</button>))}
          </motion.div>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{once:true}} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {plans.map((plan,i)=>(
            <motion.div key={plan.name} variants={fadeUp} whileHover={{y:-6}} className="relative rounded-3xl overflow-hidden flex flex-col group">
              {plan.highlight&&<div className="absolute -inset-0.5 rounded-3xl z-0" style={{background:`linear-gradient(135deg,${A},${A2})`,opacity:0.7}}/>}
              <div className="relative z-10 flex flex-col flex-1 rounded-3xl overflow-hidden" style={plan.highlight?{background:"linear-gradient(160deg,#1C1003,#120801)",boxShadow:`0 30px 80px ${A}25`}:{background:"rgba(10,16,30,0.9)",border:"1px solid rgba(255,255,255,0.06)"}}>
                {plan.highlight&&<div className="text-center py-1.5 text-[11px] font-black uppercase tracking-widest" style={{background:`linear-gradient(135deg,${A},${A2})`,color:"#000"}}>⭐ Most Popular</div>}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-white font-black text-xl mb-1">{plan.name}</h3><p className="text-[#475569] text-xs mb-6">{plan.tagline}</p>
                  <div className="mb-6">{plan.priceMonthly===null?<div className="text-3xl font-black text-white">Custom</div>:<div className="flex items-end gap-1"><span className="text-5xl font-black text-white">${annual&&plan.priceAnnual!==null?plan.priceAnnual:plan.priceMonthly}</span><span className="text-[#475569] text-sm mb-2">/mo</span></div>}{annual&&plan.priceAnnual!==null&&<div className="text-xs text-green-400 font-bold mt-1">Billed yearly · Save 30%</div>}</div>
                  <ul className="space-y-3 mb-8 flex-1">{plan.features.map((feat,fi)=>(<li key={fi} className="flex items-center gap-2.5 text-sm text-[#94A3B8]"><div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0" style={{background:`${A}20`}}><Check className="w-2.5 h-2.5" style={{color:A}} strokeWidth={3}/></div>{feat}</li>))}</ul>
                  <a href={plan.link} className="block w-full py-3.5 rounded-2xl font-bold text-sm text-center transition-all hover:scale-[1.02]" style={plan.highlight?{background:`linear-gradient(135deg,${A},${A2})`,color:"#000",boxShadow:`0 8px 30px ${A}40`}:{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.1)",color:"#94A3B8"}}>{plan.cta} <ChevronRight className="inline w-3.5 h-3.5"/></a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* UNIQUE: Brand transformation split-screen — shows "before" (generic) vs "after" (your brand) */
function WhiteLabel() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const features = [
    { icon: Globe, label: "Your Logo & Company Name", c: A },
    { icon: Lock, label: "Private Nameservers (ns1.yourdomain.com)", c: A2 },
    { icon: Shield, label: "100% Anonymous — Ajhoster Hidden", c: "#10B981" },
    { icon: Settings, label: "Custom cPanel Theme & Colors", c: "#60A5FA" },
    { icon: Users, label: "Full Client Account Management", c: "#A78BFA" },
    { icon: BarChart3, label: "Per-Client Resource Allocation", c: A },
  ];
  return (
    <section ref={ref} className="py-28" style={{ background:"linear-gradient(180deg,#020509 0%,#0A0602 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" animate={inView?"visible":"hidden"} variants={stagger} className="text-center mb-16">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5" style={{ background:`${A}12`, border:`1px solid ${A}25`, color:A }}>White Label Features</motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">Completely <span style={{ background:`linear-gradient(135deg,${A},${A2})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Your Brand</span></motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] max-w-2xl mx-auto text-lg">From the nameservers to the support emails — your clients interact exclusively with your brand, never Ajhoster.</motion.p>
        </motion.div>

        {/* Before → After transformation visual */}
        <motion.div initial={{opacity:0,y:30}} animate={inView?{opacity:1,y:0}:{}} transition={{duration:0.8,ease:[0.22,1,0.36,1]}} className="grid lg:grid-cols-3 gap-5 mb-12 items-center">
          {/* Before */}
          <div className="rounded-3xl overflow-hidden" style={{ background:"rgba(10,16,30,0.8)", border:"1px solid rgba(255,255,255,0.06)", opacity:0.6 }}>
            <div className="p-3 text-center border-b border-white/5 text-xs font-bold text-[#475569] uppercase tracking-widest">❌ Generic Host</div>
            <div className="p-6">
              <div className="text-center mb-4"><div className="text-2xl font-black text-[#475569]">HOSTING CO.</div><div className="text-xs text-[#374151]">powered by someone else</div></div>
              {["Generic Support Email","Third-Party Nameservers","Shared Control Panel","No Brand Identity"].map((item,i)=>(<div key={i} className="flex items-center gap-2 py-2 border-b border-white/5 last:border-0 text-xs text-[#374151]"><span>✗</span>{item}</div>))}
            </div>
          </div>

          {/* Arrow */}
          <div className="flex items-center justify-center">
            <motion.div animate={{ x:[-5,5,-5] }} transition={{ duration:2, repeat:Infinity, ease:"easeInOut" }} className="text-center">
              <div className="text-5xl font-black mb-2" style={{ color:A }}>→</div>
              <div className="text-xs font-bold uppercase tracking-widest" style={{color:A}}>Transform with</div>
              <div className="text-sm font-black text-white">White Label</div>
            </motion.div>
          </div>

          {/* After */}
          <div className="relative rounded-3xl overflow-hidden" style={{ border:`1px solid ${A}40`, boxShadow:`0 20px 60px ${A}15` }}>
            <div className="absolute -inset-0.5 rounded-3xl z-0" style={{ background:`linear-gradient(135deg,${A}40,${A2}30)`, opacity:0.5 }}/>
            <div className="relative z-10 rounded-3xl overflow-hidden" style={{ background:"linear-gradient(135deg,rgba(20,12,0,0.97),rgba(10,5,0,0.95))" }}>
              <div className="p-3 text-center border-b border-white/10 text-xs font-bold uppercase tracking-widest" style={{color:A}}>✅ Your Brand</div>
              <div className="p-6">
                <div className="text-center mb-4">
                  <div className="text-2xl font-black text-white">YOURHOST.COM</div>
                  <div className="text-xs" style={{color:A}}>100% your brand identity</div>
                </div>
                {["support@yourhost.com","ns1.yourhost.com","Your Custom Panel","Full Brand Identity"].map((item,i)=>(<div key={i} className="flex items-center gap-2 py-2 border-b border-white/5 last:border-0 text-xs" style={{color:"#94A3B8"}}><span style={{color:"#10B981"}}>✓</span>{item}</div>))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feature pills */}
        <motion.div initial="hidden" animate={inView?"visible":"hidden"} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f,i)=>(
            <motion.div key={i} variants={fadeUp} whileHover={{x:4}} className="flex items-center gap-4 p-5 rounded-2xl group" style={{ background:"rgba(10,16,30,0.8)", border:"1px solid rgba(255,255,255,0.06)" }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform" style={{ background:`${f.c}15`, border:`1px solid ${f.c}25` }}><f.icon className="w-5 h-5" style={{color:f.c}}/></div>
              <span className="text-sm text-[#94A3B8] font-medium">{f.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* UNIQUE: Revenue flow diagram + business tools — nothing like other pages */
function BusinessTools() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const flow = [
    { icon: Package, label: "Choose Plan", sub: "From $19.99/mo", c: A },
    { icon: Users, label: "Get Clients", sub: "10–100+", c: A2 },
    { icon: DollarSign, label: "Charge Clients", sub: "Set your price", c: "#10B981" },
    { icon: TrendingUp, label: "Keep Profit", sub: "100% yours", c: "#60A5FA" },
  ];
  const tools = [
    { icon: DollarSign, title: "WHMCS Billing Integration", desc: "Automate invoicing and provisioning. Accept PayPal, Stripe, and bank transfers.", c: A },
    { icon: TrendingUp, title: "Revenue Dashboard", desc: "Monitor MRR, account growth, and churn from a clean reseller analytics panel.", c: "#10B981" },
    { icon: Headphones, title: "Partner-Level Support", desc: "Direct 24/7 access to our expert infrastructure team. Your clients never contact us.", c: "#60A5FA" },
    { icon: Zap, title: "60-Second Provisioning", desc: "New client accounts go live in under 60 seconds. Fully automated, zero manual steps.", c: "#A78BFA" },
  ];
  return (
    <section ref={ref} className="py-28 relative overflow-hidden" style={{ background:"linear-gradient(180deg,#0A0602 0%,#020509 100%)" }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background:`radial-gradient(ellipse at 30% 50%,${A}04,transparent 60%)` }}/>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div initial="hidden" animate={inView?"visible":"hidden"} variants={stagger} className="text-center mb-16">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5" style={{ background:`${A}12`, border:`1px solid ${A}25`, color:A }}>Business Model</motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">How the Money <span style={{ background:`linear-gradient(135deg,${A},${A2})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Flows to You</span></motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] max-w-2xl mx-auto text-lg">A simple, profitable model: you pay us wholesale, charge clients retail, and pocket the difference every single month.</motion.p>
        </motion.div>

        {/* Revenue flow arrows */}
        <motion.div initial={{opacity:0}} animate={inView?{opacity:1}:{}} transition={{delay:0.3,duration:0.8}} className="flex flex-col lg:flex-row items-center justify-center gap-0 mb-16">
          {flow.map((f,i)=>(
            <div key={i} className="flex flex-col lg:flex-row items-center">
              <motion.div initial={{opacity:0,scale:0.8}} animate={inView?{opacity:1,scale:1}:{}} transition={{delay:0.4+i*0.15}} className="flex flex-col items-center p-6 rounded-3xl min-w-[140px] text-center" style={{ background:`linear-gradient(135deg,${f.c}12,${f.c}05)`, border:`1px solid ${f.c}30`, boxShadow:`0 10px 30px ${f.c}10` }}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3" style={{ background:`${f.c}20`, border:`1px solid ${f.c}30` }}><f.icon className="w-7 h-7" style={{color:f.c}}/></div>
                <div className="text-white font-black text-sm">{f.label}</div>
                <div className="text-xs mt-1 font-bold" style={{color:f.c}}>{f.sub}</div>
              </motion.div>
              {i<flow.length-1&&<motion.div initial={{opacity:0}} animate={inView?{opacity:1}:{}} transition={{delay:0.6+i*0.15}} className="text-3xl font-black mx-3 my-2 lg:my-0" style={{color:`${A}50`}}>→</motion.div>}
            </div>
          ))}
        </motion.div>

        {/* Profit calculator strip */}
        <motion.div initial={{opacity:0,y:20}} animate={inView?{opacity:1,y:0}:{}} transition={{delay:0.5,duration:0.7}} className="relative overflow-hidden p-8 rounded-3xl mb-12" style={{ background:"linear-gradient(135deg,rgba(20,12,0,0.95),rgba(5,8,16,0.9))", border:`1px solid ${A}25`, boxShadow:`0 20px 60px ${A}10` }}>
          <div className="absolute inset-0" style={{ background:`radial-gradient(circle at 100% 0%,${A}08,transparent 50%)` }}/>
          <div className="relative z-10">
            <div className="text-xs font-black uppercase tracking-widest mb-6" style={{color:A}}>💰 Example Monthly Earnings at $15/client</div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[{c:10,cost:19.99,earn:150,profit:130},{c:20,cost:19.99,earn:300,profit:280},{c:50,cost:29.99,earn:750,profit:720},{c:100,cost:49.99,earn:1500,profit:1450}].map((row,i)=>(
                <div key={i} className="p-5 rounded-2xl text-center" style={{ background:`${A}08`, border:`1px solid ${A}15` }}>
                  <div className="text-2xl font-black text-white mb-1">{row.c}</div>
                  <div className="text-[10px] text-[#64748B] mb-3">clients</div>
                  <div className="text-xl font-black" style={{color:"#10B981"}}>${row.profit}/mo</div>
                  <div className="text-[10px] text-[#64748B]">est. profit</div>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-[#475569] mt-4 text-center">*Estimates based on charging $15/client/mo. Actual margins depend on your pricing strategy.</p>
          </div>
        </motion.div>

        {/* Tool cards — horizontal rows */}
        <motion.div initial="hidden" animate={inView?"visible":"hidden"} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tools.map((t,i)=>(
            <motion.div key={i} variants={fadeUp} whileHover={{y:-5}} className="group p-6 rounded-2xl relative overflow-hidden" style={{ background:"rgba(10,16,30,0.9)", border:"1px solid rgba(255,255,255,0.06)" }}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background:`radial-gradient(circle at 50% 0%,${t.c}10,transparent 60%)` }}/>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" style={{ background:`${t.c}15`, border:`1px solid ${t.c}25` }}><t.icon className="w-6 h-6" style={{color:t.c}}/></div>
                <h3 className="text-white font-black text-sm mb-2">{t.title}</h3>
                <p className="text-[#64748B] text-xs leading-relaxed">{t.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ResellerCTA() {
  const { content } = useContent();
  const c = content.resellerHosting.cta;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  /* Animated revenue bars */
  const bars = [
    { month: "Aug", val: 38, revenue: "$380" },
    { month: "Sep", val: 52, revenue: "$520" },
    { month: "Oct", val: 61, revenue: "$610" },
    { month: "Nov", val: 74, revenue: "$740" },
    { month: "Dec", val: 88, revenue: "$880" },
    { month: "Jan", val: 100, revenue: "$1,240" },
  ];

  /* Notification ticker */
  const [notifIdx, setNotifIdx] = useState(0);
  const notifs = [
    { name: "Ahmed K.", action: "New client signed up", plan: "Pro", time: "2s ago" },
    { name: "Sara M.", action: "Upgraded to Business", plan: "Business", time: "14s ago" },
    { name: "Omar R.", action: "New client signed up", plan: "Starter", time: "31s ago" },
    { name: "Bilal T.", action: "Renewed annual plan", plan: "Pro", time: "1m ago" },
  ];
  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => setNotifIdx(i => (i + 1) % notifs.length), 3000);
    return () => clearInterval(t);
  }, [inView]);

  const benefits = [
    { icon: DollarSign, label: "100% Profit Yours", sub: "You set the price" },
    { icon: Globe, label: "Private Nameservers", sub: "ns1.yourdomain.com" },
    { icon: Shield, label: "Full White Label", sub: "Invisible to clients" },
    { icon: Headphones, label: "Partner Support", sub: "Priority 24/7 access" },
  ];

  const partnerStats = [
    { val: "1,200+", label: "Active Resellers" },
    { val: "$2,400", label: "Avg Monthly Earnings" },
    { val: "< 60s", label: "Account Provisioning" },
    { val: "99.9%", label: "Uptime Guarantee" },
  ];

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ background: "linear-gradient(180deg,#020509 0%,#0C0800 100%)" }}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div animate={{ scale:[1,1.3,1], opacity:[0.12,0.25,0.12] }} transition={{ duration:10, repeat:Infinity, ease:"easeInOut" }}
          className="absolute -top-40 right-0 w-[700px] h-[700px] rounded-full"
          style={{ background:`radial-gradient(circle,${A}20 0%,transparent 70%)`, filter:"blur(100px)" }}/>
        <motion.div animate={{ scale:[1.2,1,1.2], opacity:[0.08,0.15,0.08] }} transition={{ duration:12, repeat:Infinity, ease:"easeInOut", delay:4 }}
          className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full"
          style={{ background:`radial-gradient(circle,${A2}15 0%,transparent 70%)`, filter:"blur(80px)" }}/>
        <div className="absolute inset-0" style={{ backgroundImage:`radial-gradient(circle,rgba(255,255,255,0.025) 1px,transparent 1px)`, backgroundSize:"36px 36px" }}/>
        {/* Top separator */}
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background:`linear-gradient(90deg,transparent,${A}40,transparent)` }}/>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── LEFT: Copy + CTAs ── */}
          <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6"
              style={{ background:`${A}15`, border:`1px solid ${A}35`, color:A, boxShadow:`0 0 20px ${A}12` }}>
              <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{background:A}}/><span className="relative inline-flex rounded-full h-2 w-2" style={{background:A}}/></span>
              Partner Program — Open Now
            </motion.div>

            <motion.h2 variants={fadeUp} className="text-5xl md:text-6xl font-black text-white mb-5 tracking-tight leading-[1.05]">
              {c.title}
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[#94A3B8] text-lg leading-relaxed mb-8 max-w-lg">
              {c.subtitle}
            </motion.p>

            {/* Benefit pills */}
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3 mb-10">
              {benefits.map((b, i) => (
                <motion.div key={i} initial={{ opacity:0, scale:0.9 }} animate={inView?{opacity:1,scale:1}:{}} transition={{ delay:0.4+i*0.08 }}
                  className="flex items-center gap-3 p-3.5 rounded-2xl group hover:scale-[1.02] transition-transform"
                  style={{ background:`rgba(15,10,0,0.8)`, border:`1px solid ${A}20` }}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background:`linear-gradient(135deg,${A}25,${A}08)`, border:`1px solid ${A}30` }}>
                    <b.icon className="w-4 h-4" style={{color:A}}/>
                  </div>
                  <div>
                    <div className="text-white text-xs font-bold">{b.label}</div>
                    <div className="text-[#64748B] text-[10px]">{b.sub}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA buttons */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 mb-8">
              <a href={c.primaryLink}
                className="group relative flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-black overflow-hidden text-sm"
                style={{ background:`linear-gradient(135deg,${A},${A2})`, boxShadow:`0 4px 30px ${A}50` }}>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-white transition-opacity"/>
                <Briefcase className="w-4 h-4"/>
                {c.primaryText}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform"/>
              </a>
              <a href={c.secondaryLink}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-sm hover:bg-white/5 transition-all"
                style={{ border:"1px solid rgba(255,255,255,0.1)", color:"#94A3B8" }}>
                {c.secondaryText}
              </a>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#475569]">
              {["✓ White Label Ready","✓ Instant Setup","✓ Private Nameservers","✓ 24/7 Support","✓ 100% Profit Yours"].map((t,i)=>(
                <span key={i} className="font-medium">{t}</span>
              ))}
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Reseller Dashboard Mockup ── */}
          <motion.div initial={{ opacity:0, x:40 }} animate={inView?{opacity:1,x:0}:{}} transition={{ delay:0.3, duration:0.8, ease:[0.22,1,0.36,1] }}>
            <div className="relative">
              {/* Outer glow */}
              <div className="absolute -inset-1 rounded-3xl" style={{ background:`linear-gradient(135deg,${A}45,rgba(239,68,68,0.25),transparent)`, filter:"blur(2px)" }}/>

              <div className="relative rounded-3xl overflow-hidden" style={{ background:"linear-gradient(160deg,#130D00,#0A0800)", border:"1px solid rgba(255,255,255,0.08)" }}>

                {/* Dashboard header */}
                <div className="flex items-center justify-between px-5 py-4 border-b" style={{ background:"rgba(255,255,255,0.03)", borderColor:"rgba(255,255,255,0.07)" }}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background:`linear-gradient(135deg,${A},${A2})` }}>
                      <BarChart3 className="w-4 h-4 text-black"/>
                    </div>
                    <div>
                      <div className="text-white text-xs font-black">YourHost.com</div>
                      <div className="text-[#475569] text-[10px]">Reseller Control Center</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background:"rgba(16,185,129,0.12)", border:"1px solid rgba(16,185,129,0.25)" }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"/>
                    <span className="text-[10px] text-green-400 font-bold">LIVE</span>
                  </div>
                </div>

                {/* Revenue stats row */}
                <div className="grid grid-cols-3 gap-px border-b" style={{ borderColor:"rgba(255,255,255,0.06)", background:"rgba(255,255,255,0.05)" }}>
                  {[
                    { label:"MRR", val:"$1,240", sub:"+18% MoM", c:"#10B981" },
                    { label:"Clients", val:"47", sub:"↑ 3 this week", c:A },
                    { label:"Profit Margin", val:"78%", sub:"vs 65% last mo", c:A2 },
                  ].map((s, i) => (
                    <div key={i} className="p-4 text-center" style={{ background:"rgba(10,8,0,0.7)" }}>
                      <div className="text-[10px] text-[#475569] uppercase tracking-widest mb-1">{s.label}</div>
                      <div className="text-xl font-black" style={{color:s.c}}>{s.val}</div>
                      <div className="text-[10px] mt-0.5 font-bold" style={{color:s.c}}>{s.sub}</div>
                    </div>
                  ))}
                </div>

                {/* Revenue chart */}
                <div className="px-5 pt-5 pb-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-[10px] text-[#475569] uppercase tracking-widest font-bold">Monthly Revenue (last 6mo)</div>
                    <div className="text-xs font-black" style={{color:"#10B981"}}>▲ 226% growth</div>
                  </div>
                  <div className="flex items-end gap-2 h-24">
                    {bars.map((b, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div className="text-[9px] font-bold" style={{color: i===bars.length-1?A:"transparent"}}>{b.revenue}</div>
                        <div className="w-full rounded-t-lg relative overflow-hidden" style={{ height:`${b.val}%`, minHeight:"8px", background:`linear-gradient(180deg,${i===bars.length-1?A:"rgba(245,158,11,0.4)"} 0%,${i===bars.length-1?A2:"rgba(239,68,68,0.2)"} 100%)` }}>
                          <motion.div className="absolute inset-0 rounded-t-lg" style={{background:"rgba(255,255,255,0.1)"}} initial={{scaleY:0,originY:1}} animate={inView?{scaleY:1}:{}} transition={{delay:0.6+i*0.1,duration:0.8,ease:[0.22,1,0.36,1]}}/>
                        </div>
                        <div className="text-[8px] text-[#475569]">{b.month}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live notifications ticker */}
                <div className="mx-5 mb-5 rounded-2xl overflow-hidden" style={{ border:`1px solid ${A}20`, background:"rgba(245,158,11,0.05)" }}>
                  <div className="flex items-center gap-2 px-3 py-1.5 border-b" style={{ borderColor:`${A}15`, background:`${A}08` }}>
                    <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{background:A}}/>
                    <span className="text-[10px] font-bold uppercase tracking-widest" style={{color:A}}>Live Activity</span>
                  </div>
                  <div className="h-11 overflow-hidden relative">
                    <AnimatePresence mode="wait">
                      <motion.div key={notifIdx}
                        initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-12 }}
                        transition={{ duration:0.35, ease:[0.22,1,0.36,1] }}
                        className="flex items-center justify-between px-3 py-2.5 absolute inset-0">
                        <div className="flex items-center gap-2.5">
                          <div className="w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-black" style={{ background:`${A}20`, color:A }}>
                            {notifs[notifIdx].name.charAt(0)}
                          </div>
                          <div>
                            <span className="text-white text-[11px] font-bold">{notifs[notifIdx].name}</span>
                            <span className="text-[#64748B] text-[11px]"> · {notifs[notifIdx].action}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[9px] px-2 py-0.5 rounded-full font-bold" style={{ background:`${A}15`, color:A }}>{notifs[notifIdx].plan}</span>
                          <span className="text-[9px] text-[#475569]">{notifs[notifIdx].time}</span>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Bottom partner stats strip ── */}
      <div className="border-t" style={{ borderColor:"rgba(255,255,255,0.06)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate={inView?"visible":"hidden"} variants={stagger}
            className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0" style={{ divideColor:"rgba(255,255,255,0.06)" }}>
            {partnerStats.map((s, i) => (
              <motion.div key={i} variants={fadeUp} className="flex flex-col items-center justify-center py-8 px-6 text-center group hover:bg-white/[0.015] transition-colors">
                <div className="text-3xl font-black mb-1" style={{ color: i===1?"#10B981":i===2?A:i===3?"#60A5FA":A }}>{s.val}</div>
                <div className="text-xs text-[#475569] font-medium">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function ResellerHostingPage() {
  return (
    <div className="min-h-screen bg-[#020509] flex flex-col font-sans">
      <TopBar /><Navbar />
      <main className="flex-1"><Hero /><HowItWorks /><Plans /><WhiteLabel /><BusinessTools /><ResellerCTA /></main>
      <Footer />
    </div>
  );
}
