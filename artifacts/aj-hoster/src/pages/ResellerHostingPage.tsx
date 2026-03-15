import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Check, Briefcase, ArrowRight, Star, Users, Settings, Globe, Shield, Zap, ChevronRight, BarChart3, Lock, DollarSign, Headphones, Package, TrendingUp } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";

const fadeUp = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0 } };
const fadeIn = { hidden: { opacity: 0 }, visible: { opacity: 1 } };

function Hero() {
  const { content } = useContent();
  const h = content.resellerHosting.hero;
  return (
    <section className="min-h-[88vh] bg-[#080E1B] flex items-center relative overflow-hidden pt-28">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "linear-gradient(rgba(245,158,11,1) 1px,transparent 1px),linear-gradient(90deg,rgba(245,158,11,1) 1px,transparent 1px)", backgroundSize: "50px 50px" }} />
        <div className="absolute top-1/3 right-1/4 w-[900px] h-[500px] rounded-full opacity-10" style={{ background: "radial-gradient(ellipse,#F59E0B 0%,transparent 70%)", filter: "blur(100px)" }} />
        <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-24 left-24 w-40 h-40 rounded-full border border-amber-500/15" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /> {h.badge}
            </motion.div>
            <motion.h1 variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-black text-white leading-tight mb-5">
              {h.title1}<br /><span style={{ background: "linear-gradient(135deg,#F59E0B,#EF4444)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{h.title2}</span>
            </motion.h1>
            <motion.p variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.2 }} className="text-[#94A3B8] text-base mb-7 max-w-lg leading-relaxed">{h.subtitle}</motion.p>
            <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.3 }} className="flex flex-wrap gap-3 mb-8">
              <a href={h.primaryLink} className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-black hover:scale-105 transition-all shadow-lg shadow-amber-500/20" style={{ background: "linear-gradient(135deg,#F59E0B,#EF4444)" }}>
                <Briefcase className="w-4 h-4" /> {h.primaryText} <ArrowRight className="w-4 h-4" />
              </a>
              <a href={h.secondaryLink} className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-amber-400 border border-amber-500/30 hover:bg-amber-500/10 transition-all">{h.secondaryText}</a>
            </motion.div>
            <motion.div variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.4 }} className="grid grid-cols-2 gap-2 max-w-md">
              {h.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-[#94A3B8]">
                  <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" strokeWidth={2.5} /> {feat}
                </div>
              ))}
            </motion.div>
          </div>
          <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.35, duration: 0.6 }} className="relative hidden lg:block">
            <div className="rounded-2xl overflow-hidden border border-amber-500/20 shadow-2xl shadow-amber-500/10" style={{ background: "linear-gradient(135deg,#0D1526,#080E1B)" }}>
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-amber-400" />
                  <span className="text-xs text-[#94A3B8]">Reseller Dashboard</span>
                </div>
                <span className="text-xs text-amber-400 font-bold">WHM / cPanel</span>
              </div>
              <div className="p-6 space-y-4">
                {[
                  { label: "Active Client Accounts", val: "47 / 50", pct: 94, color: "#F59E0B" },
                  { label: "Disk Space Used", val: "62 / 100 GB", pct: 62, color: "#10B981" },
                  { label: "Monthly Revenue", val: "$1,240", pct: 80, color: "#60A5FA" },
                ].map((s, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + i * 0.13 }}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-[#94A3B8]">{s.label}</span>
                      <span className="font-bold" style={{ color: s.color }}>{s.val}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5">
                      <motion.div className="h-full rounded-full" style={{ background: s.color }} initial={{ width: 0 }} animate={{ width: `${s.pct}%` }} transition={{ delay: 1 + i * 0.13, duration: 1, ease: "easeOut" }} />
                    </div>
                  </motion.div>
                ))}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {[{ v: "100%", l: "Profit Yours" }, { v: "Private", l: "Brand Name" }, { v: "Free", l: "SSL for Clients" }, { v: "24/7", l: "Backend Support" }].map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.3 + i * 0.08 }}
                      className="text-center p-3 rounded-xl border border-white/5" style={{ background: "rgba(245,158,11,0.05)" }}>
                      <div className="text-sm font-black text-amber-400">{s.v}</div>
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

function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const steps = [
    { num: "01", icon: Package, title: "Choose a Reseller Plan", desc: "Pick the plan that fits your growth stage. Start small with 20 accounts and scale all the way to unlimited.", color: "#F59E0B" },
    { num: "02", icon: Settings, title: "Brand It as Your Own", desc: "Upload your logo, set your company name in WHM, create custom packages, and set your own pricing in minutes.", color: "#EF4444" },
    { num: "03", icon: Users, title: "Onboard Your Clients", desc: "Create cPanel accounts for each client. They see only your brand — Ajhoster is completely invisible to them.", color: "#10B981" },
    { num: "04", icon: DollarSign, title: "Keep 100% of Profit", desc: "You set the prices, you collect the payments, you keep everything. Bill monthly or annually — your business, your rules.", color: "#60A5FA" },
  ];
  return (
    <section ref={ref} className="py-24 bg-[#050810] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.p variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">Getting Started</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.1 }} className="text-3xl md:text-5xl font-black text-white mb-4">
            Your Hosting Business<br /><span style={{ background: "linear-gradient(135deg,#F59E0B,#EF4444)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Live in 4 Steps</span>
          </motion.h2>
          <motion.p variants={fadeIn} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.2 }} className="text-[#64748B] max-w-xl mx-auto">We handle all the infrastructure. You focus on winning clients and growing your recurring revenue.</motion.p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: i * 0.12 }}
              whileHover={{ y: -4 }}
              className="relative p-7 rounded-2xl border border-white/5 hover:border-amber-500/25 transition-all group" style={{ background: "rgba(13,21,38,0.7)" }}>
              <div className="text-6xl font-black absolute top-5 right-5 select-none" style={{ color: `${s.color}10` }}>{s.num}</div>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform" style={{ background: `${s.color}15` }}>
                <s.icon className="w-7 h-7" style={{ color: s.color }} />
              </div>
              <h3 className="text-white font-black text-base mb-2">{s.title}</h3>
              <p className="text-[#64748B] text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Plans() {
  const { content } = useContent();
  const { plansSection, plans } = content.resellerHosting;
  const [annual, setAnnual] = useState(false);
  return (
    <section id="reseller-plans" className="py-24 bg-[#080E1B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">Pricing</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-3xl md:text-5xl font-black text-white mb-4">{plansSection.title}</motion.h2>
          <motion.p variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-[#64748B] max-w-xl mx-auto mb-8">{plansSection.subtitle}</motion.p>
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.25 }} className="inline-flex items-center bg-[#0D1526] border border-white/10 rounded-xl p-1.5 gap-1">
            <button onClick={() => setAnnual(false)} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${!annual ? "bg-amber-500 text-black" : "text-[#64748B] hover:text-white"}`}>Monthly</button>
            <button onClick={() => setAnnual(true)} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${annual ? "bg-amber-500 text-black" : "text-[#64748B] hover:text-white"}`}>
              Annual {!annual && <span className="text-xs text-green-400 font-bold">Save 30%</span>}
            </button>
          </motion.div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="rounded-2xl overflow-hidden relative flex flex-col"
              style={plan.highlight ? { background: "linear-gradient(160deg,#1C1003,#120A01)", border: "1px solid rgba(245,158,11,0.4)", boxShadow: "0 24px 60px rgba(245,158,11,0.15)", transform: "scale(1.04)", zIndex: 10 } : { background: "rgba(13,21,38,0.8)", border: "1px solid rgba(255,255,255,0.07)" }}>
              {plan.highlight && <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: "linear-gradient(90deg,#F59E0B,#EF4444)" }} />}
              <div className="p-6 flex flex-col flex-1">
                {plan.highlight && <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-amber-500/15 text-amber-400 text-[10px] font-black uppercase tracking-wider mb-3 w-fit"><Star className="w-3 h-3" /> Most Popular</div>}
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
                      <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" strokeWidth={2.5} /> {feat}
                    </li>
                  ))}
                </ul>
                <a href={plan.link} className="block w-full py-3 rounded-xl font-bold text-sm text-center transition-all hover:scale-105"
                  style={plan.highlight ? { background: "linear-gradient(135deg,#F59E0B,#EF4444)", color: "#000" } : { border: "1px solid rgba(245,158,11,0.3)", color: "#F59E0B" }}>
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

function WhiteLabel() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const features = [
    { icon: Globe, title: "Your Brand, Your Logo", desc: "Replace every Ajhoster reference with your company name and logo inside WHM and client-facing cPanel dashboards.", color: "#F59E0B" },
    { icon: Lock, title: "Private Nameservers", desc: "Host DNS under ns1.yourdomain.com and ns2.yourdomain.com. Clients never see any third-party nameservers.", color: "#EF4444" },
    { icon: Shield, title: "100% Anonymous Reselling", desc: "Your clients will never know you're reselling. All emails, tickets, and panels show only your brand identity.", color: "#10B981" },
    { icon: Settings, title: "Custom cPanel Themes", desc: "Apply custom themes and branding to your clients' cPanel interface. Full CSS control over their hosting portal.", color: "#60A5FA" },
    { icon: Users, title: "Client Sub-accounts", desc: "Create, manage, suspend, and delete client cPanel accounts from a single WHM dashboard — full control.", color: "#A78BFA" },
    { icon: BarChart3, title: "Resource Allocation Control", desc: "Set per-client disk quotas, email limits, and bandwidth caps. Upsell resource upgrades for extra revenue.", color: "#F59E0B" },
  ];
  return (
    <section ref={ref} className="py-24 bg-[#050810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.p variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">White Label Features</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.1 }} className="text-3xl md:text-5xl font-black text-white mb-4">
            Your Brand on<br /><span style={{ background: "linear-gradient(135deg,#F59E0B,#EF4444)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Everything</span>
          </motion.h2>
          <motion.p variants={fadeIn} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.2 }} className="text-[#64748B] max-w-2xl mx-auto">Complete white-label control. Your clients interact only with your brand — Ajhoster powers everything invisibly behind the scenes.</motion.p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: i * 0.09 }}
              whileHover={{ y: -3 }}
              className="p-7 rounded-2xl border border-white/5 hover:border-amber-500/25 transition-all group" style={{ background: "rgba(13,21,38,0.6)" }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform" style={{ background: `${f.color}15` }}>
                <f.icon className="w-7 h-7" style={{ color: f.color }} />
              </div>
              <h3 className="text-white font-black text-base mb-2">{f.title}</h3>
              <p className="text-[#64748B] text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BusinessTools() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const tools = [
    { icon: DollarSign, title: "WHMCS Billing Integration", desc: "Automate invoicing, payments, and provisioning with WHMCS. Accept PayPal, Stripe, and bank transfers automatically.", color: "#F59E0B" },
    { icon: TrendingUp, title: "Revenue Tracking Dashboard", desc: "Monitor monthly recurring revenue, churn rate, and account growth from a clean reseller analytics dashboard.", color: "#10B981" },
    { icon: Headphones, title: "Backend Partner Support", desc: "While your clients contact you, you have direct access to our 24/7 expert team for any infrastructure issue.", color: "#60A5FA" },
    { icon: Zap, title: "Instant Account Provisioning", desc: "New client accounts are created in under 60 seconds. No manual intervention needed — fully automated pipeline.", color: "#A78BFA" },
  ];
  return (
    <section ref={ref} className="py-24 bg-[#080E1B] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(245,158,11,0.04) 0%, transparent 60%)" }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <motion.p variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">Business Tools</motion.p>
            <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.1 }} className="text-3xl md:text-4xl font-black text-white mb-5">
              Everything You Need to<br /><span style={{ background: "linear-gradient(135deg,#F59E0B,#EF4444)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Run a Profitable Business</span>
            </motion.h2>
            <motion.p variants={fadeIn} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.2 }} className="text-[#64748B] leading-relaxed mb-8">From automated billing to partner-level support, we give you every tool to run a professional hosting company without operational complexity.</motion.p>
            <motion.div variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.3 }}>
              <div className="p-5 rounded-2xl border border-amber-500/20" style={{ background: "rgba(245,158,11,0.05)" }}>
                <div className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">Estimated Monthly Earnings</div>
                {[{ clients: 10, price: 15, rev: "$150" }, { clients: 30, price: 15, rev: "$450" }, { clients: 50, price: 15, rev: "$750+" }].map((r, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                    <span className="text-sm text-[#94A3B8]">{r.clients} clients @ ${r.price}/mo each</span>
                    <span className="text-sm font-black text-amber-400">{r.rev}/mo</span>
                  </div>
                ))}
                <p className="text-[#475569] text-xs mt-3">*Based on Silver plan cost of $29.99/mo. Actual margins depend on your pricing strategy.</p>
              </div>
            </motion.div>
          </div>
          <div className="grid grid-cols-1 gap-5">
            {tools.map((t, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.2 + i * 0.1 }}
                className="flex gap-5 p-5 rounded-2xl border border-white/5 hover:border-amber-500/25 transition-all group" style={{ background: "rgba(13,21,38,0.7)" }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform" style={{ background: `${t.color}15` }}>
                  <t.icon className="w-6 h-6" style={{ color: t.color }} />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm mb-1">{t.title}</h3>
                  <p className="text-[#64748B] text-xs leading-relaxed">{t.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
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
    <section ref={ref} className="py-28 bg-[#050810] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, rgba(245,158,11,0.09) 0%, transparent 70%)" }} />
      <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
        <motion.div variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-widest mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /> Start Earning Recurring Revenue
        </motion.div>
        <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.1 }} className="text-3xl md:text-5xl font-black text-white mb-5">{c.title}</motion.h2>
        <motion.p variants={fadeIn} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.2 }} className="text-[#64748B] mb-10 text-lg">{c.subtitle}</motion.p>
        <motion.div variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={c.primaryLink} className="flex items-center justify-center gap-2 px-9 py-4 rounded-xl font-bold text-sm text-black hover:scale-105 transition-all shadow-lg shadow-amber-500/25" style={{ background: "linear-gradient(135deg,#F59E0B,#EF4444)" }}>
            <Briefcase className="w-4 h-4" /> {c.primaryText}
          </a>
          <a href={c.secondaryLink} className="flex items-center justify-center gap-2 px-9 py-4 rounded-xl font-bold text-sm text-amber-400 border border-amber-500/30 hover:bg-amber-500/10 transition-all">{c.secondaryText}</a>
        </motion.div>
        <motion.div variants={fadeIn} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.45 }} className="mt-8 flex flex-wrap justify-center gap-6 text-xs text-[#475569] font-medium">
          {["✅ White Label Ready", "⚡ Instant Setup", "🔒 Private Nameservers", "💬 24/7 Support", "💰 100% Profit Yours"].map((t, i) => <span key={i}>{t}</span>)}
        </motion.div>
      </div>
    </section>
  );
}

export default function ResellerHostingPage() {
  return (
    <div className="min-h-screen bg-[#080E1B] flex flex-col font-sans">
      <TopBar /><Navbar />
      <main className="flex-1"><Hero /><HowItWorks /><Plans /><WhiteLabel /><BusinessTools /><CTA /></main>
      <Footer />
    </div>
  );
}
