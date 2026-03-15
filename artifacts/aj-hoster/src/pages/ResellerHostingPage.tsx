import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Check, Briefcase, ArrowRight, Star, Users, Settings, Globe, Shield, Zap, ChevronRight, BarChart3, Lock, DollarSign, Headphones, Package, TrendingUp, Sparkles } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };
const A = "#F59E0B";
const A2 = "#EF4444";

function Hero() {
  const { content } = useContent();
  const h = content.resellerHosting.hero;
  return (
    <section className="min-h-screen bg-[#020509] flex items-center relative overflow-hidden pt-24">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.12, 0.25, 0.12] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 right-1/3 w-[700px] h-[700px] rounded-full" style={{ background: `radial-gradient(circle, ${A}30 0%, transparent 70%)`, filter: "blur(80px)" }} />
        <motion.div animate={{ scale: [1.2, 1, 1.2], opacity: [0.08, 0.15, 0.08] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full" style={{ background: `radial-gradient(circle, ${A2}20 0%, transparent 70%)`, filter: "blur(80px)" }} />
        <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)`, backgroundSize: "32px 32px" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 60%, #020509 100%)" }} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8 text-xs font-bold uppercase tracking-widest"
              style={{ background: `linear-gradient(135deg, ${A}20, ${A}08)`, border: `1px solid ${A}40`, color: A, boxShadow: `0 0 20px ${A}15` }}>
              <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: A }} /><span className="relative inline-flex rounded-full h-2 w-2" style={{ background: A }} /></span>
              {h.badge}
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">
              {h.title1}<br />
              <span style={{ background: `linear-gradient(135deg, ${A}, ${A2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{h.title2}</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-[#94A3B8] text-lg mb-8 max-w-lg leading-relaxed">{h.subtitle}</motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-10">
              <a href={h.primaryLink} className="group relative flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm text-black overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${A}, ${A2})`, boxShadow: `0 0 30px ${A}50` }}>
                <Briefcase className="w-4 h-4" /> {h.primaryText} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href={h.secondaryLink} className="flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm hover:bg-white/5 transition-all"
                style={{ border: "1px solid rgba(255,255,255,0.12)", color: "#CBD5E1" }}>
                {h.secondaryText}
              </a>
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-2.5 max-w-sm">
              {h.features.map((f, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-[#64748B]">
                  <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0" style={{ background: `${A}20` }}>
                    <Check className="w-2.5 h-2.5" style={{ color: A }} strokeWidth={3} />
                  </div>
                  {f}
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="hidden lg:block">
            <div className="relative">
              <div className="absolute -inset-1 rounded-3xl" style={{ background: `linear-gradient(135deg, ${A}50, transparent, ${A2}30)`, filter: "blur(1px)" }} />
              <div className="relative rounded-3xl overflow-hidden" style={{ background: "rgba(5,8,16,0.97)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/5" style={{ background: "rgba(255,255,255,0.02)" }}>
                  <div className="flex items-center gap-2.5">
                    <Briefcase className="w-4 h-4" style={{ color: A }} />
                    <span className="text-xs text-[#64748B]">Reseller Dashboard</span>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: `${A}15`, color: A }}>WHM / cPanel</span>
                </div>
                <div className="p-5 grid grid-cols-2 gap-3 border-b border-white/5">
                  {[{ v: "47", l: "Active Clients", c: A }, { v: "$1,240", l: "Monthly Revenue", c: "#10B981" }, { v: "100%", l: "Profit Yours", c: "#60A5FA" }, { v: "Private", l: "Brand Label", c: A2 }].map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 + i * 0.1 }}
                      className="text-center p-3 rounded-xl" style={{ background: `${s.c}10`, border: `1px solid ${s.c}25` }}>
                      <div className="text-xl font-black" style={{ color: s.c }}>{s.v}</div>
                      <div className="text-[10px] text-[#475569] mt-0.5">{s.l}</div>
                    </motion.div>
                  ))}
                </div>
                <div className="p-5 space-y-3">
                  {[{ l: "Active Client Accounts", v: "47 / 50", p: 94, c: A }, { l: "Disk Space", v: "62 / 100 GB", p: 62, c: "#10B981" }, { l: "Monthly Revenue", v: "$1,240 MRR", p: 80, c: "#60A5FA" }].map((bar, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 + i * 0.12 }}>
                      <div className="flex justify-between text-xs mb-1.5"><span className="text-[#64748B]">{bar.l}</span><span style={{ color: bar.c }} className="font-bold">{bar.v}</span></div>
                      <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
                        <motion.div className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${bar.c}, ${bar.c}80)` }}
                          initial={{ width: 0 }} animate={{ width: `${bar.p}%` }} transition={{ delay: 1.2 + i * 0.15, duration: 1.2, ease: "easeOut" }} />
                      </div>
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

function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const steps = [
    { num: "01", icon: Package, title: "Choose a Plan", desc: "Pick the reseller plan that fits your growth. Start small with 20 accounts and scale to unlimited.", color: A },
    { num: "02", icon: Settings, title: "Brand as Your Own", desc: "Upload your logo, set your company name in WHM, create custom packages, and set your own pricing in minutes.", color: "#EC4899" },
    { num: "03", icon: Users, title: "Onboard Your Clients", desc: "Create cPanel accounts for each client. They only see your brand — Ajhoster is completely invisible.", color: "#10B981" },
    { num: "04", icon: DollarSign, title: "Keep 100% Profit", desc: "Set your own prices, collect payments your way, keep everything. Bill monthly or annually — your rules.", color: "#60A5FA" },
  ];
  return (
    <section ref={ref} className="py-28" style={{ background: "linear-gradient(180deg, #020509 0%, #0A0602 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="text-center mb-16">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5" style={{ background: `${A}12`, border: `1px solid ${A}25`, color: A }}>Getting Started</motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
            Your Business Live in{" "}
            <span style={{ background: `linear-gradient(135deg, ${A}, ${A2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>4 Steps</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] max-w-xl mx-auto text-lg">We handle all the infrastructure. You focus on winning clients and growing your recurring revenue.</motion.p>
        </motion.div>
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -6 }}
              className="relative group p-8 rounded-3xl overflow-hidden"
              style={{ background: "linear-gradient(135deg, rgba(10,16,30,0.95), rgba(5,8,16,0.9))", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `radial-gradient(circle at 50% 0%, ${s.color}12, transparent 60%)` }} />
              <div className="absolute top-5 right-5 text-6xl font-black select-none" style={{ color: `${s.color}10` }}>{s.num}</div>
              <div className="relative z-10">
                <div className="relative mb-6">
                  <div className="absolute inset-0 rounded-2xl" style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}80)`, filter: "blur(10px)", opacity: 0.4 }} />
                  <div className="relative w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    style={{ background: `linear-gradient(135deg, ${s.color}30, ${s.color}10)`, border: `1px solid ${s.color}40` }}>
                    <s.icon className="w-7 h-7" style={{ color: s.color }} />
                  </div>
                </div>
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
    <section id="reseller-plans" className="py-28" style={{ background: "linear-gradient(180deg, #0A0602 0%, #020509 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5" style={{ background: `${A}12`, border: `1px solid ${A}25`, color: A }}>
            <Sparkles className="w-3 h-3" /> Reseller Pricing
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">{plansSection.title}</motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] max-w-xl mx-auto text-lg mb-8">{plansSection.subtitle}</motion.p>
          <motion.div variants={fadeUp} className="inline-flex items-center p-1 rounded-2xl gap-1" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            {["Monthly", "Annual"].map((label, i) => (
              <button key={i} onClick={() => setAnnual(i === 1)} className="relative px-6 py-2.5 rounded-xl text-sm font-bold transition-all">
                {((i === 0 && !annual) || (i === 1 && annual)) && (
                  <motion.div layoutId="resellerPlanTab" className="absolute inset-0 rounded-xl" style={{ background: `linear-gradient(135deg, ${A}, ${A2})` }} />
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
              {plan.highlight && <div className="absolute -inset-0.5 rounded-3xl z-0" style={{ background: `linear-gradient(135deg, ${A}, ${A2})`, opacity: 0.7 }} />}
              <div className="relative z-10 flex flex-col flex-1 rounded-3xl overflow-hidden"
                style={plan.highlight
                  ? { background: "linear-gradient(160deg, #1C1003, #120801)", boxShadow: `0 30px 80px ${A}25` }
                  : { background: "rgba(10,16,30,0.9)", border: "1px solid rgba(255,255,255,0.06)" }}>
                {plan.highlight && (
                  <div className="text-center py-1.5 text-[11px] font-black uppercase tracking-widest" style={{ background: `linear-gradient(135deg, ${A}, ${A2})`, color: "#000" }}>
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
                        <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0" style={{ background: `${A}20` }}>
                          <Check className="w-2.5 h-2.5" style={{ color: A }} strokeWidth={3} />
                        </div>
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <a href={plan.link} className="block w-full py-3.5 rounded-2xl font-bold text-sm text-center transition-all hover:scale-[1.02]"
                    style={plan.highlight
                      ? { background: `linear-gradient(135deg, ${A}, ${A2})`, color: "#000", boxShadow: `0 8px 30px ${A}40` }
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

function WhiteLabel() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const features = [
    { icon: Globe, title: "Your Brand, Your Logo", desc: "Replace every Ajhoster reference with your company name and logo inside WHM and client-facing cPanel.", color: A, big: true },
    { icon: Lock, title: "Private Nameservers", desc: "ns1.yourdomain.com & ns2.yourdomain.com. Clients never see third-party servers.", color: A2, big: false },
    { icon: Shield, title: "100% Anonymous", desc: "Your clients will never know Ajhoster powers the infrastructure. All emails show your brand.", color: "#10B981", big: false },
    { icon: Settings, title: "Custom cPanel Themes", desc: "Full CSS control over your clients' cPanel interface for complete brand consistency.", color: "#60A5FA", big: false },
    { icon: Users, title: "Full Client Management", desc: "Create, suspend, delete cPanel accounts from a single WHM dashboard with complete control over every account.", color: "#A78BFA", big: true },
    { icon: BarChart3, title: "Resource Control", desc: "Set per-client disk quotas, email limits, and bandwidth caps. Upsell upgrades for extra revenue.", color: A, big: false },
  ];
  return (
    <section ref={ref} className="py-28" style={{ background: "linear-gradient(180deg, #020509 0%, #0A0602 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="text-center mb-16">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5" style={{ background: `${A}12`, border: `1px solid ${A}25`, color: A }}>White Label Features</motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
            Your Brand on{" "}
            <span style={{ background: `linear-gradient(135deg, ${A}, ${A2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Everything</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] max-w-2xl mx-auto text-lg">Complete white-label control. Your clients only interact with your brand — Ajhoster powers it all invisibly.</motion.p>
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

function BusinessTools() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const tools = [
    { icon: DollarSign, title: "WHMCS Billing Integration", desc: "Automate invoicing, payments, and provisioning. Accept PayPal, Stripe, and bank transfers automatically.", color: A },
    { icon: TrendingUp, title: "Revenue Tracking", desc: "Monitor MRR, churn rate, and account growth from a clean reseller analytics dashboard.", color: "#10B981" },
    { icon: Headphones, title: "Partner-Level Support", desc: "While your clients contact you, you have direct 24/7 access to our expert infrastructure team.", color: "#60A5FA" },
    { icon: Zap, title: "Instant Provisioning", desc: "New client accounts created in under 60 seconds. Fully automated — zero manual intervention.", color: "#A78BFA" },
  ];
  return (
    <section ref={ref} className="py-28 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #0A0602 0%, #020509 100%)" }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at 30% 50%, ${A}05, transparent 60%)` }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5" style={{ background: `${A}12`, border: `1px solid ${A}25`, color: A }}>Business Tools</motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-white mb-5 tracking-tight leading-tight">
              Everything to Run a{" "}
              <span style={{ background: `linear-gradient(135deg, ${A}, ${A2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Profitable Business</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[#64748B] leading-relaxed mb-8 text-lg">From automated billing to partner-level support — every tool to run a professional hosting company without operational complexity.</motion.p>

            {/* Revenue calculator card */}
            <motion.div variants={fadeUp} className="relative overflow-hidden p-6 rounded-3xl"
              style={{ background: "linear-gradient(135deg, rgba(15,10,3,0.95), rgba(5,8,16,0.9))", border: `1px solid ${A}25`, boxShadow: `0 20px 60px ${A}10` }}>
              <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 100% 0%, ${A}10, transparent 50%)` }} />
              <div className="relative z-10">
                <div className="text-xs font-black uppercase tracking-widest mb-4" style={{ color: A }}>💰 Estimated Monthly Earnings</div>
                {[{ c: 10, p: 15, rev: "$150" }, { c: 30, p: 15, rev: "$450" }, { c: 50, p: 15, rev: "$750+" }].map((r, i) => (
                  <div key={i} className="flex justify-between items-center py-3 border-b last:border-0" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                    <span className="text-sm text-[#94A3B8]">{r.c} clients @ ${r.p}/mo each</span>
                    <span className="text-sm font-black" style={{ color: A }}>{r.rev}/mo</span>
                  </div>
                ))}
                <p className="text-[10px] text-[#475569] mt-3">*Based on Silver plan. Margins depend on your pricing strategy.</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="space-y-4">
            {tools.map((t, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ x: 4 }}
                className="flex gap-5 p-6 rounded-2xl group transition-all"
                style={{ background: "rgba(10,16,30,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="relative">
                  <div className="absolute inset-0 rounded-xl" style={{ background: t.color, filter: "blur(8px)", opacity: 0.3 }} />
                  <div className="relative w-12 h-12 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300"
                    style={{ background: `linear-gradient(135deg, ${t.color}25, ${t.color}08)`, border: `1px solid ${t.color}30` }}>
                    <t.icon className="w-6 h-6" style={{ color: t.color }} />
                  </div>
                </div>
                <div>
                  <h3 className="text-white font-black text-base mb-1">{t.title}</h3>
                  <p className="text-[#64748B] text-sm leading-relaxed">{t.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  const { content } = useContent();
  const c = content.resellerHosting.cta;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section ref={ref} className="py-28 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #020509 0%, #0A0602 100%)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full" style={{ background: `radial-gradient(circle, ${A}20 0%, transparent 70%)`, filter: "blur(60px)" }} />
        <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
      </div>
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger}>
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-8"
            style={{ background: `${A}15`, border: `1px solid ${A}30`, color: A, boxShadow: `0 0 30px ${A}20` }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: A }} /> Start Earning Recurring Revenue
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">{c.title}</motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] mb-12 text-xl max-w-2xl mx-auto">{c.subtitle}</motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href={c.primaryLink} className="group relative flex items-center justify-center gap-2 px-10 py-4 rounded-2xl font-bold text-black overflow-hidden"
              style={{ background: `linear-gradient(135deg, ${A}, ${A2})`, boxShadow: `0 0 40px ${A}50` }}>
              <Briefcase className="w-5 h-5" /> {c.primaryText}
            </a>
            <a href={c.secondaryLink} className="flex items-center justify-center gap-2 px-10 py-4 rounded-2xl font-bold hover:bg-white/5 transition-all"
              style={{ border: "1px solid rgba(255,255,255,0.1)", color: "#94A3B8" }}>
              {c.secondaryText}
            </a>
          </motion.div>
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-8 text-sm text-[#475569]">
            {["✓ White Label Ready", "✓ Instant Setup", "✓ Private Nameservers", "✓ 24/7 Support", "✓ 100% Profit Yours"].map((t, i) => <span key={i} className="font-medium">{t}</span>)}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default function ResellerHostingPage() {
  return (
    <div className="min-h-screen bg-[#020509] flex flex-col font-sans">
      <TopBar /><Navbar />
      <main className="flex-1"><Hero /><HowItWorks /><Plans /><WhiteLabel /><BusinessTools /><CTA /></main>
      <Footer />
    </div>
  );
}
