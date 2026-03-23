import { motion } from "framer-motion";
import { useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Mail, Phone, MessageCircle, Ticket, MapPin, Clock, ArrowRight, Send, Check, ChevronDown } from "lucide-react";

// ── HERO ──────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="pt-36 pb-16 bg-[#080E1B] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "linear-gradient(rgba(56,177,237,1) 1px,transparent 1px),linear-gradient(90deg,rgba(56,177,237,1) 1px,transparent 1px)", backgroundSize: "50px 50px" }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full opacity-10" style={{ background: "radial-gradient(ellipse,#38b1ed 0%,transparent 70%)", filter: "blur(80px)" }} />
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#38b1ed]/10 border border-[#38b1ed]/20 text-[#38b1ed] text-xs font-bold uppercase tracking-widest mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#38b1ed] animate-pulse" /> Support Available 24/7
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-display font-black text-white mb-4">
          We're Here to <span className="text-gradient">Help You</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-[#94A3B8] text-base max-w-xl mx-auto">
          Our expert support team is online around the clock. Choose how you'd like to reach us.
        </motion.p>
      </div>
    </section>
  );
}

// ── CONTACT CHANNELS ──────────────────────────────────────────────────────────
const channels = [
  { icon: MessageCircle, title: "Live Chat", desc: "Instant answers from our support team. Average response: under 2 minutes.", action: "Start Chat", href: "https://clientarea.ajhoster.com", color: "#38b1ed", tag: "Fastest" },
  { icon: Ticket, title: "Support Ticket", desc: "Submit a detailed ticket and get expert technical help within 1 hour.", action: "Open Ticket", href: "https://clientarea.ajhoster.com/submitticket.php", color: "#60A5FA", tag: null },
  { icon: Phone, title: "Phone Support", desc: "Talk to our team directly — available during business hours.", action: "+92 335 4515891", href: "tel:+923354515891", color: "#34D399", tag: null },
  { icon: Mail, title: "Email Support", desc: "Send us an email for non-urgent queries. We reply within 4 hours.", action: "technical@ajhoster.com", href: "mailto:technical@ajhoster.com", color: "#A78BFA", tag: null },
];

function Channels() {
  return (
    <section className="py-16 bg-[#050810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {channels.map((ch, i) => (
            <motion.a key={i} href={ch.href} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} whileHover={{ y: -5 }}
              className="rounded-2xl p-5 border border-white/6 group block relative overflow-hidden" style={{ background: "rgba(13,21,38,0.7)" }}>
              {ch.tag && <div className="absolute top-3 right-3 text-[9px] font-extrabold px-2 py-0.5 rounded-full" style={{ background: `${ch.color}20`, color: ch.color, border: `1px solid ${ch.color}30` }}>{ch.tag}</div>}
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" style={{ background: `${ch.color}15`, border: `1px solid ${ch.color}25` }}>
                <ch.icon className="w-6 h-6" style={{ color: ch.color }} />
              </div>
              <h3 className="text-sm font-bold text-white mb-2">{ch.title}</h3>
              <p className="text-xs text-[#64748B] leading-relaxed mb-4">{ch.desc}</p>
              <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: ch.color }}>
                {ch.action} <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CONTACT FORM ──────────────────────────────────────────────────────────────
function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", dept: "general", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputClass = "w-full bg-[#0D1526] border border-white/8 rounded-xl px-4 py-3 text-white text-sm placeholder-[#475569] focus:outline-none focus:border-[#38b1ed]/60 transition-colors";

  return (
    <section className="py-20 bg-[#080E1B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left info */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#38b1ed]/10 border border-[#38b1ed]/20 text-[#38b1ed] text-xs font-bold uppercase tracking-widest mb-5">Send a Message</motion.div>
            <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }} className="text-3xl font-display font-extrabold text-white mb-4">
              Tell Us How We <span className="text-gradient">Can Help</span>
            </motion.h2>
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.16 }} className="text-sm text-[#64748B] mb-8 leading-relaxed">
              Fill out the form and we'll get back to you within 1–4 hours. For urgent issues, use live chat or call us directly.
            </motion.p>
            <div className="space-y-4">
              {[
                { icon: MapPin, label: "Office", val: "Karachi, Pakistan" },
                { icon: Clock, label: "Hours", val: "Mon–Sat, 9:00 AM – 9:00 PM PKT" },
                { icon: Phone, label: "Phone", val: "+92 335 4515891" },
                { icon: Mail, label: "Email", val: "technical@ajhoster.com" },
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#38b1ed]/10 border border-[#38b1ed]/15 flex items-center justify-center shrink-0"><item.icon className="w-4 h-4 text-[#38b1ed]" /></div>
                  <div><div className="text-[10px] text-[#475569] uppercase tracking-wider font-bold">{item.label}</div><div className="text-sm text-[#94A3B8] font-medium">{item.val}</div></div>
                </motion.div>
              ))}
            </div>
          </div>
          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.12 }} className="lg:col-span-3">
            <div className="rounded-2xl border border-white/7 p-7" style={{ background: "rgba(13,21,38,0.7)" }}>
              {sent ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center mx-auto mb-5">
                    <Check className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-sm text-[#64748B]">We'll get back to you within 1–4 hours. Check your email for confirmation.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><label className="text-xs font-bold text-[#64748B] mb-1.5 block uppercase tracking-wider">Full Name *</label><input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="John Smith" className={inputClass} /></div>
                    <div><label className="text-xs font-bold text-[#64748B] mb-1.5 block uppercase tracking-wider">Email Address *</label><input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="john@example.com" className={inputClass} /></div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><label className="text-xs font-bold text-[#64748B] mb-1.5 block uppercase tracking-wider">Department</label>
                      <select value={form.dept} onChange={e => setForm({...form, dept: e.target.value})} className={inputClass + " cursor-pointer"}>
                        <option value="general">General Inquiry</option>
                        <option value="technical">Technical Support</option>
                        <option value="billing">Billing & Payments</option>
                        <option value="sales">Sales</option>
                        <option value="abuse">Abuse Reports</option>
                      </select>
                    </div>
                    <div><label className="text-xs font-bold text-[#64748B] mb-1.5 block uppercase tracking-wider">Subject *</label><input required value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} placeholder="How can we help?" className={inputClass} /></div>
                  </div>
                  <div><label className="text-xs font-bold text-[#64748B] mb-1.5 block uppercase tracking-wider">Message *</label><textarea required rows={5} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Describe your issue or question in detail..." className={inputClass + " resize-none"} /></div>
                  <button type="submit" className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm text-black hover:scale-[1.02] transition-all" style={{ background: "linear-gradient(135deg,#38b1ed,#62c8f7)" }}>
                    <Send className="w-4 h-4" /> Send Message
                  </button>
                  <p className="text-center text-[10px] text-[#475569]">We reply within 1–4 hours on weekdays, 4–8 hours on weekends.</p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── QUICK FAQ ─────────────────────────────────────────────────────────────────
const faqs = [
  { q: "How quickly will I get a response?", a: "Live chat: under 2 minutes. Support tickets: within 1 hour. Email: within 4 hours on weekdays." },
  { q: "Is support available on weekends?", a: "Yes — live chat and ticket support are available 24/7 every day including weekends and public holidays." },
  { q: "Can I call for support?", a: "Yes. Our phone support line is available Monday–Saturday, 9 AM–9 PM PKT at +92 335 4515891." },
  { q: "What information should I include in my support ticket?", a: "Include your domain name, cPanel username, a detailed description of the issue, and any error messages you're seeing. Screenshots help too." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-16 bg-[#050810]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl font-display font-extrabold text-white mb-8 text-center">Common <span className="text-gradient">Questions</span></motion.h2>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="rounded-xl border overflow-hidden cursor-pointer" style={{ borderColor: open === i ? "rgba(56,177,237,0.3)" : "rgba(255,255,255,0.07)", background: "rgba(13,21,38,0.6)" }}
              onClick={() => setOpen(open === i ? null : i)}>
              <div className="flex items-center justify-between p-4">
                <span className="text-sm font-bold" style={{ color: open === i ? "#38b1ed" : "#E2E8F0" }}>{f.q}</span>
                <motion.div animate={{ rotate: open === i ? 180 : 0 }}><ChevronDown className="w-4 h-4 text-[#475569]" /></motion.div>
              </div>
              <motion.div initial={false} animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }} className="overflow-hidden">
                <p className="px-4 pb-4 text-sm text-[#64748B] leading-relaxed">{f.a}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#080E1B] flex flex-col font-sans">
      <TopBar /><Navbar />
      <main className="flex-1"><Hero /><Channels /><ContactForm /><FAQ /></main>
      <Footer />
    </div>
  );
}
