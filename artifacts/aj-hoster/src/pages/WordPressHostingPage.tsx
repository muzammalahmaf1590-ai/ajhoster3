import { motion } from "framer-motion";
import { useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Check, LayoutTemplate, ArrowRight, Star } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";

function Hero() {
  const { content } = useContent();
  const h = content.wordpressHosting.hero;
  return (
    <section className="min-h-[80vh] bg-[#080E1B] flex items-center relative overflow-hidden pt-28">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "linear-gradient(rgba(167,139,250,1) 1px,transparent 1px),linear-gradient(90deg,rgba(167,139,250,1) 1px,transparent 1px)", backgroundSize: "50px 50px" }} />
        <div className="absolute top-1/3 left-1/4 w-[700px] h-[400px] rounded-full opacity-10" style={{ background: "radial-gradient(ellipse,#A78BFA 0%,transparent 70%)", filter: "blur(80px)" }} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 relative z-10">
        <div className="max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" /> {h.badge}
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-display font-black text-white leading-tight mb-5">
            {h.title1}<br /><span style={{ background: "linear-gradient(135deg,#A78BFA,#EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{h.title2}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-[#94A3B8] text-base mb-7 max-w-lg">{h.subtitle}</motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-wrap gap-3 mb-8">
            <a href={h.primaryLink} className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white hover:scale-105 transition-all" style={{ background: "linear-gradient(135deg,#7C3AED,#EC4899)" }}>
              <LayoutTemplate className="w-4 h-4" /> {h.primaryText} <ArrowRight className="w-4 h-4" />
            </a>
            <a href={h.secondaryLink} className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-purple-400 border border-purple-500/30 hover:bg-purple-500/10 transition-all">{h.secondaryText}</a>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="grid grid-cols-2 gap-2 max-w-md">
            {h.features.map((feat, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-[#94A3B8]">
                <Check className="w-3.5 h-3.5 text-purple-400 shrink-0" strokeWidth={2.5} /> {feat}
              </div>
            ))}
          </motion.div>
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
    <section id="wp-plans" className="py-20 bg-[#050810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-display font-extrabold text-white mb-3">
            {plansSection.title}
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-[#64748B] text-sm max-w-xl mx-auto mb-6">{plansSection.subtitle}</motion.p>
          <div className="inline-flex items-center bg-[#0D1526] border border-white/10 rounded-xl p-1.5 gap-1">
            <button onClick={() => setAnnual(false)} className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${!annual ? "bg-purple-600 text-white" : "text-[#64748B] hover:text-white"}`}>Monthly</button>
            <button onClick={() => setAnnual(true)} className={`px-5 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${annual ? "bg-purple-600 text-white" : "text-[#64748B] hover:text-white"}`}>
              Annual {!annual && <span className="text-xs text-green-400 font-bold">Save 30%</span>}
            </button>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="rounded-2xl overflow-hidden relative"
              style={plan.highlight ? { background: "linear-gradient(160deg,#16073A,#0A0522)", border: "1px solid rgba(167,139,250,0.4)", boxShadow: "0 24px 60px rgba(167,139,250,0.12)", transform: "scale(1.04)", zIndex: 10 } : { background: "rgba(13,21,38,0.8)", border: "1px solid rgba(255,255,255,0.07)" }}>
              {plan.highlight && <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: "linear-gradient(90deg,#7C3AED,#EC4899)" }} />}
              <div className="p-6">
                {plan.highlight && (
                  <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-purple-500/15 text-purple-400 text-[10px] font-black uppercase tracking-wider mb-3">
                    <Star className="w-3 h-3" /> Most Popular
                  </div>
                )}
                <h3 className="text-white font-display font-black text-xl mb-1">{plan.name}</h3>
                <p className="text-[#64748B] text-xs mb-5">{plan.tagline}</p>
                <div className="mb-6">
                  {plan.priceMonthly === null ? (
                    <div className="text-2xl font-display font-black text-white">Custom</div>
                  ) : (
                    <>
                      <span className="text-3xl font-display font-black text-white">${annual && plan.priceAnnual !== null ? plan.priceAnnual : plan.priceMonthly}</span>
                      <span className="text-[#64748B] text-xs ml-1">/mo</span>
                      {annual && plan.priceAnnual !== null && <div className="text-green-400 text-xs font-bold mt-1">Billed annually</div>}
                    </>
                  )}
                </div>
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((feat, fi) => (
                    <li key={fi} className="flex items-center gap-2 text-xs text-[#94A3B8]">
                      <Check className="w-3.5 h-3.5 text-purple-400 shrink-0" strokeWidth={2.5} /> {feat}
                    </li>
                  ))}
                </ul>
                <a href={plan.link} className="block w-full py-2.5 rounded-xl font-bold text-sm text-center transition-all"
                  style={plan.highlight ? { background: "linear-gradient(135deg,#7C3AED,#EC4899)", color: "#fff" } : { border: "1px solid rgba(167,139,250,0.3)", color: "#A78BFA" }}>
                  {plan.cta}
                </a>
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
  return (
    <section className="py-20 bg-[#080E1B] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, rgba(167,139,250,0.07) 0%, transparent 70%)" }} />
      <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
        <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-5xl font-display font-black text-white mb-4">{c.title}</motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-[#64748B] mb-8">{c.subtitle}</motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href={c.primaryLink} className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm text-white hover:scale-105 transition-all" style={{ background: "linear-gradient(135deg,#7C3AED,#EC4899)" }}>
            <LayoutTemplate className="w-4 h-4" /> {c.primaryText}
          </a>
          <a href={c.secondaryLink} className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm text-purple-400 border border-purple-500/30 hover:bg-purple-500/10 transition-all">{c.secondaryText}</a>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="mt-6 flex flex-wrap justify-center gap-6 text-xs text-[#475569] font-medium">
          {["✅ 30-Day Money-Back", "⚡ LiteSpeed Cache", "🔒 Auto Updates", "💬 WordPress Experts"].map((t, i) => <span key={i}>{t}</span>)}
        </motion.div>
      </div>
    </section>
  );
}

export default function WordPressHostingPage() {
  return (
    <div className="min-h-screen bg-[#080E1B] flex flex-col font-sans">
      <TopBar /><Navbar />
      <main className="flex-1"><Hero /><Plans /><CTA /></main>
      <Footer />
    </div>
  );
}
