import { motion } from "framer-motion";
import { useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Shield, CheckCircle, XCircle, Clock, ArrowRight, Mail, ChevronDown, Zap } from "lucide-react";

// ── HERO ──────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="pt-36 pb-16 bg-[#080E1B] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[280px] opacity-10 rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse,#34D399 0%,transparent 70%)", filter: "blur(80px)" }} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold uppercase tracking-widest mb-6">
          <Shield className="w-3 h-3" /> 30-Day Money-Back Guarantee
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-display font-black text-white mb-4">
          Our <span style={{ background: "linear-gradient(135deg,#34D399,#00C2C8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Refund Policy</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-[#94A3B8] text-base max-w-xl mx-auto leading-relaxed">
          We stand behind our service with a 30-day money-back guarantee on qualifying plans. If you're not completely satisfied, we'll make it right.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex items-center justify-center gap-3 mt-6 flex-wrap">
          {["30-Day Guarantee", "No Questions Asked", "Fast Processing"].map((t, i) => (
            <div key={i} className="flex items-center gap-1.5 text-sm text-green-400 font-semibold"><CheckCircle className="w-4 h-4" />{t}</div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ── ELIGIBILITY GRID ──────────────────────────────────────────────────────────
function Eligibility() {
  const eligible = [
    "New shared hosting accounts within 30 days of first purchase",
    "New WordPress hosting accounts within 30 days",
    "New reseller hosting accounts within 30 days",
    "Billing errors or duplicate charges — anytime",
    "Service outages exceeding our 99.9% SLA — credit issued",
    "Pre-paid annual plans cancelled within 30 days of signup",
  ];
  const notEligible = [
    "VPS or dedicated server plans (provisioned immediately)",
    "Domain registration, transfer, or renewal fees",
    "SSL certificate purchases after issuance",
    "WHMCS or cPanel license fees already billed to us",
    "Accounts suspended for Terms of Service violations",
    "Renewals of existing hosting plans (new purchases only)",
    "Add-on services: IP addresses, extra storage upgrades",
    "Accounts with data recovery services already performed",
  ];
  return (
    <section className="py-16 bg-[#050810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl font-display font-extrabold text-white mb-2">Refund <span style={{ background: "linear-gradient(135deg,#34D399,#00C2C8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Eligibility</span></motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-sm text-[#64748B]">Understanding what qualifies makes the process smooth and fast.</motion.p>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Eligible */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-2xl border border-green-500/20 overflow-hidden" style={{ background: "rgba(13,21,38,0.7)" }}>
            <div className="flex items-center gap-3 px-5 py-4 border-b border-green-500/10" style={{ background: "rgba(52,211,153,0.05)" }}>
              <CheckCircle className="w-5 h-5 text-green-400" />
              <h3 className="text-base font-bold text-green-400">Eligible for Refund</h3>
            </div>
            <div className="p-5 space-y-3">
              {eligible.map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-[#CBD5E1]">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          {/* Not eligible */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-2xl border border-red-500/20 overflow-hidden" style={{ background: "rgba(13,21,38,0.7)" }}>
            <div className="flex items-center gap-3 px-5 py-4 border-b border-red-500/10" style={{ background: "rgba(239,68,68,0.05)" }}>
              <XCircle className="w-5 h-5 text-red-400" />
              <h3 className="text-base font-bold text-red-400">Not Eligible for Refund</h3>
            </div>
            <div className="p-5 space-y-3">
              {notEligible.map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-[#94A3B8]">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── HOW TO REQUEST ────────────────────────────────────────────────────────────
const steps = [
  { n: "01", icon: Mail, title: "Submit a Request", desc: "Open a billing support ticket from your client area at ajhoster.com/clientarea, or email billing@ajhoster.com. Include your account username and order number.", color: "#00C2C8" },
  { n: "02", icon: CheckCircle, title: "Verification", desc: "Our billing team will verify your account, confirm eligibility, and review your request. This typically takes 1–4 business hours.", color: "#34D399" },
  { n: "03", icon: Clock, title: "Processing", desc: "Approved refunds are processed within 3–5 business days. You'll receive a confirmation email once the refund has been issued.", color: "#60A5FA" },
];

function HowToRequest() {
  return (
    <section className="py-20 bg-[#080E1B]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold uppercase tracking-widest mb-5">Simple Process</motion.div>
          <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }} className="text-3xl md:text-4xl font-display font-extrabold text-white">
            How to Request <span style={{ background: "linear-gradient(135deg,#34D399,#00C2C8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>a Refund</span>
          </motion.h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6 relative">
          <div className="hidden md:block absolute top-10 left-[16.5%] right-[16.5%] h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(52,211,153,0.3), transparent)" }} />
          {steps.map((step, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} className="flex flex-col items-center text-center">
              <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.12 + 0.1, type: "spring", stiffness: 200 }}
                className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5 relative" style={{ background: `${step.color}12`, border: `2px solid ${step.color}30` }}>
                <step.icon className="w-8 h-8" style={{ color: step.color }} />
                <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-extrabold" style={{ background: step.color, color: "#000" }}>{step.n}</div>
              </motion.div>
              <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline callout */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="mt-14 grid sm:grid-cols-3 gap-4">
          {[
            { label: "Request Review", time: "1–4 hours", color: "#00C2C8" },
            { label: "Approval Decision", time: "Same business day", color: "#34D399" },
            { label: "Funds Returned", time: "3–5 business days", color: "#60A5FA" },
          ].map((item, i) => (
            <div key={i} className="rounded-xl p-4 border border-white/6 text-center" style={{ background: "rgba(13,21,38,0.6)" }}>
              <div className="text-lg font-display font-black mb-1" style={{ color: item.color }}>{item.time}</div>
              <div className="text-xs text-[#64748B]">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ── SPECIAL CASES ─────────────────────────────────────────────────────────────
function SpecialCases() {
  return (
    <section className="py-16 bg-[#050810]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl font-display font-extrabold text-white mb-8 text-center">Special <span style={{ background: "linear-gradient(135deg,#34D399,#00C2C8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Circumstances</span></motion.h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "Downtime Credits", desc: "If we fail to meet our 99.9% monthly uptime SLA, you are entitled to a prorated service credit for the affected period. Credits are applied automatically or on request.", color: "#00C2C8" },
            { title: "Billing Disputes", desc: "For unauthorized charges or billing errors, we investigate and resolve within 48 hours. Confirmed errors are refunded in full regardless of the 30-day window.", color: "#34D399" },
            { title: "Annual Plan Cancellation", desc: "Cancellations of annual plans after 30 days receive prorated refunds for unused months, minus a 10% administration fee.", color: "#F59E0B" },
            { title: "Force Majeure", desc: "In cases of extended service disruptions due to events beyond our control (natural disasters, war, etc.), we assess credits on a case-by-case basis.", color: "#60A5FA" },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              className="rounded-xl p-5 border border-white/6" style={{ background: "rgba(13,21,38,0.6)", borderLeft: `3px solid ${item.color}40` }}>
              <h3 className="text-sm font-bold text-white mb-2">{item.title}</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── FAQ ───────────────────────────────────────────────────────────────────────
const faqs = [
  { q: "How long does a refund take to appear in my account?", a: "After approval, refunds are processed within 3–5 business days. Credit card refunds may take an additional 5–10 days to appear depending on your bank." },
  { q: "Can I get a refund on a domain renewal?", a: "No. Domain registrations and renewals are non-refundable as the cost is immediately passed on to the domain registry. Domain transfers are also non-refundable once initiated." },
  { q: "What if I'm unsatisfied with a VPS plan?", a: "VPS plans are non-refundable due to immediate resource provisioning. However, we encourage you to contact support — we'll do everything possible to resolve the issue before processing a cancellation." },
  { q: "If I upgrade mid-cycle, can I get a refund on the original plan?", a: "When upgrading, the remaining balance on your original plan is applied as account credit toward the new plan. There is no cash refund for upgrades." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-16 bg-[#080E1B]">
      <div className="max-w-3xl mx-auto px-4">
        <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl font-display font-extrabold text-white mb-8 text-center">Refund <span style={{ background: "linear-gradient(135deg,#34D399,#00C2C8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>FAQs</span></motion.h2>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="rounded-xl border overflow-hidden cursor-pointer" style={{ borderColor: open === i ? "rgba(52,211,153,0.3)" : "rgba(255,255,255,0.07)", background: "rgba(13,21,38,0.6)" }}
              onClick={() => setOpen(open === i ? null : i)}>
              <div className="flex items-center justify-between p-4">
                <span className="text-sm font-bold" style={{ color: open === i ? "#34D399" : "#E2E8F0" }}>{f.q}</span>
                <motion.div animate={{ rotate: open === i ? 180 : 0 }}><ChevronDown className="w-4 h-4 text-[#475569]" /></motion.div>
              </div>
              <motion.div initial={false} animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }} className="overflow-hidden">
                <p className="px-4 pb-4 text-sm text-[#64748B] leading-relaxed">{f.a}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="mt-8 text-center">
          <p className="text-sm text-[#64748B] mb-4">Still have questions about our refund policy?</p>
          <a href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-black" style={{ background: "linear-gradient(135deg,#34D399,#00C2C8)" }}>
            <Mail className="w-4 h-4" /> Contact Billing Support <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-[#080E1B] flex flex-col font-sans">
      <TopBar /><Navbar />
      <main className="flex-1"><Hero /><Eligibility /><HowToRequest /><SpecialCases /><FAQ /></main>
      <Footer />
    </div>
  );
}
