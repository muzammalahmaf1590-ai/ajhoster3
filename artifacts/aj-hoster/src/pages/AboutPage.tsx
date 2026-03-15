import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Shield, Zap, Users, Globe, Heart, Award, Server, Clock, ArrowRight, CheckCircle } from "lucide-react";

// ── HERO ──────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="pt-36 pb-20 bg-[#080E1B] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "linear-gradient(rgba(0,194,200,1) 1px,transparent 1px),linear-gradient(90deg,rgba(0,194,200,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[350px] rounded-full opacity-10" style={{ background: "radial-gradient(ellipse,#00C2C8 0%,transparent 70%)", filter: "blur(80px)" }} />
      </div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00C2C8]/10 border border-[#00C2C8]/20 text-[#00C2C8] text-xs font-bold uppercase tracking-widest mb-6">
          <Heart className="w-3 h-3" /> Proudly Serving Pakistan's Web
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-display font-black text-white mb-5 leading-tight">
          Powering Pakistan's<br /><span className="text-gradient">Digital Future</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-[#94A3B8] text-base max-w-2xl mx-auto leading-relaxed">
          Ajhoster is Pakistan's fastest-growing web hosting company — built by engineers who believe every business deserves enterprise-grade hosting at an accessible price.
        </motion.p>
      </div>
    </section>
  );
}

// ── STATS ─────────────────────────────────────────────────────────────────────
function Counter({ end, suffix, label, delay }: { end: number; suffix: string; label: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="text-center">
      <motion.div className="text-4xl md:text-5xl font-display font-black text-white mb-2"
        initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay, duration: 0.5 }}>
        <motion.span initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: delay + 0.2 }}>
          {end.toLocaleString()}{suffix}
        </motion.span>
      </motion.div>
      <div className="text-sm text-[#64748B] font-medium">{label}</div>
    </div>
  );
}

function Stats() {
  return (
    <section className="py-16 bg-[#050810] border-y border-white/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <Counter end={500000} suffix="+" label="Websites Hosted" delay={0.1} />
          <Counter end={99.98} suffix="%" label="Average Uptime" delay={0.2} />
          <Counter end={8} suffix="+" label="Years of Excellence" delay={0.3} />
          <Counter end={50} suffix="+" label="Expert Team Members" delay={0.4} />
        </div>
      </div>
    </section>
  );
}

// ── OUR STORY ─────────────────────────────────────────────────────────────────
const timeline = [
  { year: "2015", title: "Humble Beginnings", desc: "Ajhoster was founded in Karachi with a single server and a mission: make enterprise hosting accessible to Pakistani businesses.", color: "#00C2C8" },
  { year: "2017", title: "LiteSpeed Upgrade", desc: "We transitioned our entire fleet to LiteSpeed Enterprise — giving customers up to 5× faster speeds than Apache-based competitors.", color: "#60A5FA" },
  { year: "2019", title: "NVMe Revolution", desc: "All servers upgraded to pure NVMe SSD storage — 7,000 MB/s read speeds that completely eliminated disk I/O bottlenecks.", color: "#A78BFA" },
  { year: "2021", title: "100,000 Customers", desc: "We celebrated our 100,000th hosted website milestone. Our support team expanded to 24/7 coverage.", color: "#34D399" },
  { year: "2023", title: "Enterprise Security", desc: "Deployed Imunify360 and CloudLinux across all shared hosting nodes — giving every customer enterprise-grade security.", color: "#F59E0B" },
  { year: "2025", title: "500,000+ Sites", desc: "Today, over half a million websites trust Ajhoster's infrastructure. We're just getting started.", color: "#F87171" },
];

function Story() {
  return (
    <section className="py-20 bg-[#080E1B]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00C2C8]/10 border border-[#00C2C8]/20 text-[#00C2C8] text-xs font-bold uppercase tracking-widest mb-5">Our Journey</motion.div>
          <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }} className="text-3xl md:text-4xl font-display font-extrabold text-white">
            From One Server to <span className="text-gradient">Half a Million Sites</span>
          </motion.h2>
        </div>
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#00C2C8]/30 via-[#60A5FA]/20 to-transparent" />
          <div className="space-y-8">
            {timeline.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-5 pl-2">
                <div className="relative shrink-0 flex flex-col items-center" style={{ width: "2rem" }}>
                  <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 + 0.1, type: "spring" }}
                    className="w-4 h-4 rounded-full border-2 z-10 mt-1" style={{ background: item.color, borderColor: item.color, boxShadow: `0 0 12px ${item.color}60` }} />
                </div>
                <div className="pb-2">
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full font-mono" style={{ background: `${item.color}15`, color: item.color, border: `1px solid ${item.color}25` }}>{item.year}</span>
                    <h3 className="text-sm font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="text-sm text-[#64748B] leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── VALUES ────────────────────────────────────────────────────────────────────
const values = [
  { icon: Zap, title: "Performance First", desc: "Every decision we make is filtered through one lens: will this make our customers' sites faster? LiteSpeed, NVMe, CDN — all of it is for you.", color: "#F59E0B" },
  { icon: Shield, title: "Security Without Compromise", desc: "We don't offer security as an upsell. Imunify360, daily malware scans, free SSL and WAF are standard on every plan.", color: "#34D399" },
  { icon: Heart, title: "Customer Obsession", desc: "Our NPS score of 92 means customers love us. We pick up support tickets in under an hour and live chat in under 2 minutes — every time.", color: "#F87171" },
  { icon: Globe, title: "Accessible to Everyone", desc: "Enterprise-grade hosting shouldn't cost enterprise prices. We keep our prices honest so every Pakistani business can compete globally.", color: "#60A5FA" },
];

function Values() {
  return (
    <section className="py-20 bg-[#050810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00C2C8]/10 border border-[#00C2C8]/20 text-[#00C2C8] text-xs font-bold uppercase tracking-widest mb-5">Our Values</motion.div>
          <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }} className="text-3xl md:text-4xl font-display font-extrabold text-white">
            What We <span className="text-gradient">Stand For</span>
          </motion.h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -5 }}
              className="rounded-2xl p-6 border border-white/6 group" style={{ background: "rgba(13,21,38,0.6)" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" style={{ background: `${v.color}12`, border: `1px solid ${v.color}25` }}>
                <v.icon className="w-6 h-6" style={{ color: v.color }} />
              </div>
              <h3 className="text-sm font-bold text-white mb-2">{v.title}</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── WHY CHOOSE US ─────────────────────────────────────────────────────────────
function WhyUs() {
  return (
    <section className="py-20 bg-[#080E1B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00C2C8]/10 border border-[#00C2C8]/20 text-[#00C2C8] text-xs font-bold uppercase tracking-widest mb-5">Why Ajhoster</motion.div>
            <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }} className="text-3xl md:text-4xl font-display font-extrabold text-white mb-5">
              Built Different. <span className="text-gradient">Proven Results.</span>
            </motion.h2>
            <div className="space-y-4">
              {[
                { t: "LiteSpeed Enterprise on every plan", d: "Not just on premium tiers — every shared, VPS and WordPress plan runs LiteSpeed for 5× faster performance." },
                { t: "CloudLinux for resource isolation", d: "Your site's CPU/RAM is protected from other users on the same server. No noisy-neighbor problems." },
                { t: "Imunify360 security suite", d: "AI-powered real-time malware protection, brute-force blocking and proactive virus scanning on all servers." },
                { t: "Transparent pricing", d: "No bait-and-switch renewal rates. No surprise fees. What you see is what you pay at renewal." },
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-[#00C2C8] shrink-0 mt-0.5" />
                  <div><div className="text-sm font-bold text-white">{item.t}</div><div className="text-xs text-[#64748B]">{item.d}</div></div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Server, v: "LiteSpeed", l: "Web Server", color: "#00C2C8" },
              { icon: Award, v: "99.98%", l: "Avg Uptime", color: "#34D399" },
              { icon: Clock, v: "<2 min", l: "Chat Response", color: "#60A5FA" },
              { icon: Users, v: "500K+", l: "Sites Hosted", color: "#A78BFA" },
              { icon: Shield, v: "Imunify360", l: "Security", color: "#F87171" },
              { icon: Zap, v: "NVMe", l: "SSD Storage", color: "#F59E0B" },
            ].map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} whileHover={{ y: -3 }}
                className="rounded-xl p-4 border border-white/6" style={{ background: "rgba(13,21,38,0.6)" }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-2" style={{ background: `${s.color}15`, border: `1px solid ${s.color}25` }}><s.icon className="w-4 h-4" style={{ color: s.color }} /></div>
                <div className="text-base font-bold text-white">{s.v}</div>
                <div className="text-xs text-[#64748B]">{s.l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── CTA ───────────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section className="py-20 bg-[#050810] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, rgba(0,194,200,0.07) 0%, transparent 70%)" }} />
      <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
        <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-5xl font-display font-black text-white mb-4">
          Join <span className="text-gradient">500,000+</span> Websites
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-[#64748B] mb-8">Experience the Ajhoster difference — LiteSpeed speed, enterprise security, human support.</motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="https://ajhoster.com/clientarea/index.php?rp=/store/shared-hosting" className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm text-black hover:scale-105 transition-all" style={{ background: "linear-gradient(135deg,#00C2C8,#00E0E6)" }}>
            <Zap className="w-4 h-4" /> Get Started — From $2.99/mo
          </a>
          <a href="/contact" className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm text-[#00C2C8] border border-[#00C2C8]/30 hover:bg-[#00C2C8]/10 transition-all">
            Contact Us <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#080E1B] flex flex-col font-sans">
      <TopBar /><Navbar />
      <main className="flex-1"><Hero /><Stats /><Story /><Values /><WhyUs /><CTA /></main>
      <Footer />
    </div>
  );
}
