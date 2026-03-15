import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Cpu, HardDrive, Zap, Shield, Globe, Server, Database, Lock, RefreshCw, Activity } from "lucide-react";

const stack = [
  { label: "Web Server",   value: "LiteSpeed Enterprise", icon: Zap,      color: "#F59E0B" },
  { label: "OS",           value: "CloudLinux 8",          icon: Server,   color: "#38b1ed" },
  { label: "PHP",          value: "8.3 + OPcache",         icon: Cpu,      color: "#A78BFA" },
  { label: "Database",     value: "MySQL 8.0 / MariaDB",   icon: Database, color: "#34D399" },
  { label: "Storage",      value: "Pure NVMe SSD",         icon: HardDrive,color: "#60A5FA" },
  { label: "Firewall",     value: "Imunify360",            icon: Shield,   color: "#F87171" },
  { label: "SSL",          value: "Auto-Renew Let's Encrypt", icon: Lock,  color: "#38b1ed" },
  { label: "CDN",          value: "Integrated + Cloudflare", icon: Globe,  color: "#F59E0B" },
];

const metrics = [
  { label: "NVMe Read Speed",     value: "7,000 MB/s",  pct: 97, color: "#38b1ed" },
  { label: "NVMe Write Speed",    value: "6,500 MB/s",  pct: 91, color: "#60A5FA" },
  { label: "IOPS Throughput",     value: "1,000,000+",  pct: 100, color: "#A78BFA" },
  { label: "Network Bandwidth",   value: "1 Gbps Port", pct: 85, color: "#34D399" },
  { label: "Time to First Byte",  value: "< 50 ms",     pct: 98, color: "#F59E0B" },
  { label: "LiteSpeed vs Apache", value: "5× Faster",   pct: 100, color: "#F87171" },
];

function MetricBar({ metric, index }: { metric: typeof metrics[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-[#94A3B8]">{metric.label}</span>
        <span className="text-xs font-extrabold font-mono" style={{ color: metric.color }}>{metric.value}</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={inView ? { width: `${metric.pct}%` } : { width: 0 }}
          transition={{ duration: 1.1, delay: index * 0.1, ease: "easeOut" }}
          style={{ background: metric.color }}
        />
      </div>
    </div>
  );
}

const certifications = [
  { label: "PCI DSS", sub: "Level 1 Compliant" },
  { label: "ISO 27001", sub: "Certified" },
  { label: "GDPR", sub: "Compliant" },
  { label: "99.9% SLA", sub: "Guaranteed" },
];

export function TechSpecs() {
  return (
    <section className="py-20 bg-[#080E1B] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(56,177,237,0.2), transparent)" }} />
        <div className="absolute bottom-0 left-0 w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(56,177,237,0.1), transparent)" }} />
        {/* Faint grid */}
        <div className="absolute inset-0 opacity-[0.018]" style={{
          backgroundImage: "linear-gradient(rgba(56,177,237,1) 1px, transparent 1px), linear-gradient(90deg, rgba(56,177,237,1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
        <div className="absolute top-0 right-1/4 w-64 h-64 rounded-full opacity-[0.07]" style={{ background: "radial-gradient(circle, #38b1ed, transparent 70%)", filter: "blur(60px)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#38b1ed]/10 border border-[#38b1ed]/20 text-[#38b1ed] text-xs font-bold uppercase tracking-widest mb-5"
          >
            <Activity className="w-3 h-3" />
            Infrastructure
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-3xl md:text-4xl font-display font-extrabold text-white mb-3"
          >
            Built on{" "}
            <span className="text-gradient">Enterprise-Grade</span>{" "}
            Technology
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            className="text-sm text-[#64748B]"
          >
            Every server is purpose-built for speed, reliability, and security — the same stack trusted by Fortune 500 companies.
          </motion.p>
        </div>

        {/* Main two-column grid */}
        <div className="grid lg:grid-cols-2 gap-8">

          {/* Left: Tech stack terminal card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="rounded-2xl overflow-hidden border border-white/7"
            style={{ background: "rgba(8,14,27,0.9)" }}
          >
            {/* Terminal bar */}
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/6" style={{ background: "rgba(13,21,38,0.8)" }}>
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
              <span className="ml-3 text-[11px] text-[#475569] font-mono">server.ajhoster.com — stack overview</span>
              <div className="ml-auto flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[10px] text-green-400 font-bold">LIVE</span>
              </div>
            </div>

            {/* Stack rows */}
            <div className="p-4 space-y-1">
              {stack.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl group hover:bg-white/4 transition-colors cursor-default"
                >
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${item.color}18`, border: `1px solid ${item.color}30` }}>
                    <item.icon className="w-3.5 h-3.5" style={{ color: item.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-[#475569] font-semibold uppercase tracking-wider">{item.label}</span>
                      <span className="text-xs font-bold font-mono text-right" style={{ color: item.color }}>{item.value}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom bar */}
            <div className="px-4 py-3 border-t border-white/6 flex items-center justify-between" style={{ background: "rgba(13,21,38,0.5)" }}>
              <span className="text-[11px] text-[#334E68] font-mono">$ uptime — all systems operational</span>
              <span className="text-[11px] text-[#38b1ed] font-mono font-bold">99.98%</span>
            </div>
          </motion.div>

          {/* Right: Performance metrics */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-6"
          >
            {/* Metric bars card */}
            <div className="rounded-2xl border border-white/7 p-6" style={{ background: "rgba(13,21,38,0.6)" }}>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-7 h-7 rounded-lg bg-[#38b1ed]/10 border border-[#38b1ed]/20 flex items-center justify-center">
                  <Activity className="w-3.5 h-3.5 text-[#38b1ed]" />
                </div>
                <span className="text-sm font-bold text-white">Performance Benchmarks</span>
              </div>
              <div className="space-y-4">
                {metrics.map((m, i) => (
                  <MetricBar key={m.label} metric={m} index={i} />
                ))}
              </div>
            </div>

            {/* Certifications row */}
            <div className="grid grid-cols-4 gap-3">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="rounded-xl border border-white/7 p-3 text-center"
                  style={{ background: "rgba(13,21,38,0.6)" }}
                >
                  <div className="text-xs font-extrabold text-white mb-1">{cert.label}</div>
                  <div className="text-[10px] text-[#475569] font-medium">{cert.sub}</div>
                </motion.div>
              ))}
            </div>

            {/* Data center stat row */}
            <div className="rounded-2xl border border-white/7 px-5 py-4 flex items-center justify-between gap-4" style={{ background: "rgba(13,21,38,0.6)" }}>
              {[
                { icon: Globe, val: "6",       label: "Regions",      color: "#38b1ed" },
                { icon: Server, val: "200+",   label: "PoPs",         color: "#60A5FA" },
                { icon: Activity, val: "< 50ms", label: "Avg TTFB",  color: "#34D399" },
                { icon: RefreshCw, val: "Daily", label: "Backups",   color: "#F59E0B" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="flex flex-col items-center gap-1.5 flex-1"
                >
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}15`, border: `1px solid ${stat.color}25` }}>
                    <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
                  </div>
                  <span className="text-base font-display font-black text-white leading-none">{stat.val}</span>
                  <span className="text-[10px] text-[#475569] font-semibold uppercase tracking-wider">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
