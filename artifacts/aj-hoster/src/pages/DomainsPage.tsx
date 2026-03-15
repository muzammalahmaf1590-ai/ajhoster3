import { motion } from "framer-motion";
import { useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Search, Globe, Lock, RefreshCw, Mail, Shield, ArrowRight, Check, Zap, ChevronRight } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";
import { useCurrency } from "@/contexts/CurrencyContext";

// ── 1. HERO ───────────────────────────────────────────────────────────────────
function Hero() {
  const { content } = useContent();
  const h = content.domains.hero;
  const [query, setQuery] = useState("");

  return (
    <section className="min-h-[80vh] bg-[#080E1B] flex items-center relative overflow-hidden pt-28">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "linear-gradient(rgba(0,194,200,1) 1px,transparent 1px),linear-gradient(90deg,rgba(0,194,200,1) 1px,transparent 1px)", backgroundSize: "50px 50px" }} />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-10" style={{ background: "radial-gradient(ellipse,#00C2C8 0%,transparent 70%)", filter: "blur(80px)" }} />
      </div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00C2C8]/10 border border-[#00C2C8]/20 text-[#00C2C8] text-xs font-bold uppercase tracking-widest mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00C2C8] animate-pulse" /> {h.badge}
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-display font-black text-white leading-tight mb-5 whitespace-pre-line">
          {h.title.split("\n").map((line, i) => (
            <span key={i} className={i === 1 ? "block text-gradient" : "block"}>{line}</span>
          ))}
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-[#94A3B8] text-base mb-8 max-w-xl mx-auto">
          {h.subtitle}
        </motion.p>

        {/* Domain search bar */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex max-w-xl mx-auto mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#475569]" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search for your domain name…"
              className="w-full bg-[#0D1526] border border-white/10 rounded-l-xl pl-11 pr-4 py-4 text-white text-sm focus:outline-none focus:border-[#00C2C8]/60 placeholder-[#475569]"
            />
          </div>
          <a
            href={`${h.primaryLink}${query ? `&query=${encodeURIComponent(query)}` : ""}`}
            className="flex items-center gap-2 px-6 py-4 rounded-r-xl font-bold text-sm text-black"
            style={{ background: "linear-gradient(135deg,#00C2C8,#00E0E6)" }}
          >
            {h.primaryText}
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex flex-wrap justify-center gap-3">
          {[".com", ".net", ".org", ".pk", ".store", ".io"].map(ext => (
            <span key={ext} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#94A3B8] text-xs font-mono font-bold hover:border-[#00C2C8]/40 hover:text-[#00C2C8] transition-colors cursor-pointer">{ext}</span>
          ))}
          <a href={h.secondaryLink} className="px-3 py-1.5 rounded-full bg-[#00C2C8]/10 border border-[#00C2C8]/20 text-[#00C2C8] text-xs font-bold hover:bg-[#00C2C8]/20 transition-colors">
            {h.secondaryText} →
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ── 2. TLD PRICING ────────────────────────────────────────────────────────────
function TLDPricing() {
  const { content } = useContent();
  const { formatPrice } = useCurrency();
  const { tldSection, tlds } = content.domains;

  return (
    <section className="py-20 bg-[#050810]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-display font-extrabold text-white mb-3">
            {tldSection.title}
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-[#64748B] text-sm max-w-xl mx-auto">{tldSection.subtitle}</motion.p>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl overflow-hidden border border-white/8">
          <div className="grid grid-cols-4 bg-[#0D1526] px-6 py-3 text-xs font-bold text-[#475569] uppercase tracking-wider">
            <span>Extension</span>
            <span className="text-center">Register</span>
            <span className="text-center">Renew</span>
            <span className="text-center">Transfer</span>
          </div>
          {tlds.map((tld, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="grid grid-cols-4 px-6 py-4 border-t border-white/5 hover:bg-[#0D1526]/60 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-[#00C2C8]" />
                <span className="text-white font-mono font-bold">{tld.ext}</span>
              </div>
              <div className="text-center">
                <span className="text-[#00C2C8] font-bold">{formatPrice(tld.register)}</span>
                <span className="text-[#475569] text-xs">/yr</span>
              </div>
              <div className="text-center">
                <span className="text-[#94A3B8] font-medium">{formatPrice(tld.renew)}</span>
                <span className="text-[#475569] text-xs">/yr</span>
              </div>
              <div className="text-center">
                <span className="text-[#94A3B8] font-medium">{formatPrice(tld.transfer)}</span>
                <span className="text-[#475569] text-xs">/yr</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ── 3. FEATURES ───────────────────────────────────────────────────────────────
const featureIcons = [Shield, Globe, RefreshCw, ArrowRight, Mail, Lock];

function DomainFeatures() {
  const { content } = useContent();
  const { featuresSection, featureItems } = content.domains;

  return (
    <section className="py-20 bg-[#080E1B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-display font-extrabold text-white mb-3">
            {featuresSection.title}
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-[#64748B] text-sm max-w-xl mx-auto">{featuresSection.subtitle}</motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featureItems.map((item, i) => {
            const Icon = featureIcons[i % featureIcons.length];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-[#0D1526] border border-white/8 rounded-2xl p-6 hover:border-[#00C2C8]/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#00C2C8]/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[#00C2C8]" />
                </div>
                <h3 className="text-white font-bold text-sm mb-2">{item.title}</h3>
                <p className="text-[#64748B] text-xs leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── 4. WHY CHOOSE US ──────────────────────────────────────────────────────────
function WhyChoose() {
  const { content } = useContent();
  const { whySection } = content.domains;

  return (
    <section className="py-20 bg-[#050810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-display font-extrabold text-white mb-3">
              {whySection.title}
            </motion.h2>
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-[#64748B] text-sm mb-8">{whySection.subtitle}</motion.p>
            <div className="space-y-3">
              {whySection.items.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-[#00C2C8]/15 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#00C2C8]" strokeWidth={3} />
                  </div>
                  <span className="text-[#94A3B8] text-sm font-medium">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Stats visual */}
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="grid grid-cols-2 gap-4">
            {[
              { val: "100K+", label: "Domains Registered", color: "#00C2C8" },
              { val: "99.9%", label: "DNS Uptime SLA", color: "#34D399" },
              { val: "500+", label: "TLDs Available", color: "#A78BFA" },
              { val: "24/7", label: "Expert Support", color: "#F59E0B" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-[#0D1526] border border-white/8 rounded-2xl p-6 text-center"
              >
                <div className="text-3xl font-display font-black mb-2" style={{ color: stat.color }}>{stat.val}</div>
                <div className="text-[#64748B] text-xs font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── 5. HOW IT WORKS ───────────────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    { num: "01", title: "Search Your Domain", desc: "Type your preferred domain name and check availability across hundreds of extensions instantly." },
    { num: "02", title: "Choose & Configure", desc: "Pick your TLD, set registration period, enable WHOIS privacy and additional DNS options." },
    { num: "03", title: "Complete Registration", desc: "Checkout securely. Your domain is live within seconds and ready to point to any server." },
  ];

  return (
    <section className="py-20 bg-[#080E1B]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-display font-extrabold text-white mb-3">
            Register a Domain in <span className="text-gradient">3 Simple Steps</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative bg-[#0D1526] border border-white/8 rounded-2xl p-6 text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#00C2C8]/10 border border-[#00C2C8]/20 flex items-center justify-center text-xl font-display font-black text-[#00C2C8] mx-auto mb-4">
                {step.num}
              </div>
              <h3 className="text-white font-bold text-sm mb-2">{step.title}</h3>
              <p className="text-[#64748B] text-xs leading-relaxed">{step.desc}</p>
              {i < 2 && (
                <ChevronRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 text-[#00C2C8]/40 z-10" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── 6. CTA ────────────────────────────────────────────────────────────────────
function DomainCTA() {
  const { content } = useContent();
  const c = content.domains.ctaSection;

  return (
    <section className="py-20 bg-[#050810] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, rgba(0,194,200,0.08) 0%, transparent 70%)" }} />
      <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
        <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-5xl font-display font-black text-white mb-4">
          {c.title}
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-[#64748B] mb-8 max-w-xl mx-auto">
          {c.subtitle}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href={c.primaryLink} className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm text-black hover:scale-105 transition-all" style={{ background: "linear-gradient(135deg,#00C2C8,#00E0E6)" }}>
            <Zap className="w-4 h-4" /> {c.primaryText}
          </a>
          <a href={c.secondaryLink} className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm text-[#00C2C8] border border-[#00C2C8]/30 hover:bg-[#00C2C8]/10 transition-all">
            {c.secondaryText}
          </a>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="mt-6 flex flex-wrap justify-center gap-6 text-xs text-[#475569] font-medium">
          {["✅ Free WHOIS Privacy", "⚡ Instant Registration", "🔒 Domain Lock Included", "💬 24/7 Domain Support"].map((t, i) => <span key={i}>{t}</span>)}
        </motion.div>
      </div>
    </section>
  );
}

export default function DomainsPage() {
  return (
    <div className="min-h-screen bg-[#080E1B] flex flex-col font-sans">
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TLDPricing />
        <DomainFeatures />
        <WhyChoose />
        <HowItWorks />
        <DomainCTA />
      </main>
      <Footer />
    </div>
  );
}
