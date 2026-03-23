import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check, X, Zap, Shield, Clock, HeadphonesIcon, Globe, HardDrive, RefreshCw, DollarSign, ArrowRight, Award } from "lucide-react";

const rows = [
  { feature: "LiteSpeed Enterprise", icon: Zap, us: "Yes — All Plans", them: "Nginx/Apache only" },
  { feature: "NVMe SSD Storage", icon: HardDrive, us: "100% NVMe", them: "Old SATA SSDs" },
  { feature: "99.9% Uptime SLA", icon: Clock, us: "Guaranteed SLA", them: "Best effort only" },
  { feature: "24/7 Live Support", icon: HeadphonesIcon, us: "Under 3 min reply", them: "Ticket queue, hours" },
  { feature: "Free SSL Certificate", icon: Shield, us: "All plans, auto-renew", them: "Paid or limited" },
  { feature: "Daily Backups", icon: RefreshCw, us: "Included free", them: "Paid add-on" },
  { feature: "Free Domain", icon: Globe, us: "Yes — Annual plans", them: "Extra charge" },
  { feature: "No Hidden Fees", icon: DollarSign, us: "Price is final price", them: "Renewal price hikes" },
];

function ScoreBar({ score, total, color, delay }: { score: number; total: number; color: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="h-2 rounded-full overflow-hidden bg-white/10">
      <motion.div
        className="h-full rounded-full"
        initial={{ width: 0 }}
        animate={inView ? { width: `${(score / total) * 100}%` } : { width: 0 }}
        transition={{ duration: 1.2, delay, ease: "easeOut" }}
        style={{ background: color }}
      />
    </div>
  );
}

function FeatureRow({ row, index }: { row: typeof rows[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 py-3.5 border-b border-white/5 last:border-0 group"
    >
      {/* Ajhoster side */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.06 + 0.1 }}
        className="flex items-center gap-2.5 justify-end"
      >
        <span className="text-sm font-semibold text-white text-right leading-tight">{row.us}</span>
        <div className="w-6 h-6 rounded-full bg-[#38b1ed]/15 border border-[#38b1ed]/40 flex items-center justify-center shrink-0 group-hover:bg-[#38b1ed]/25 transition-colors">
          <Check className="w-3.5 h-3.5 text-[#38b1ed]" strokeWidth={2.5} />
        </div>
      </motion.div>

      {/* Feature label center */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.06 + 0.05 }}
        className="flex flex-col items-center gap-1.5 px-2"
      >
        <div className="w-8 h-8 rounded-xl bg-[#0D1526] border border-white/10 flex items-center justify-center shrink-0">
          <row.icon className="w-4 h-4 text-[#94A3B8]" />
        </div>
        <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider text-center whitespace-nowrap">{row.feature}</span>
      </motion.div>

      {/* Competitors side */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.06 + 0.1 }}
        className="flex items-center gap-2.5"
      >
        <div className="w-6 h-6 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center shrink-0">
          <X className="w-3.5 h-3.5 text-red-400" strokeWidth={2.5} />
        </div>
        <span className="text-sm font-medium text-[#64748B] leading-tight">{row.them}</span>
      </motion.div>
    </motion.div>
  );
}

export function CompareHosting() {
  return (
    <section className="py-16 bg-[#050810] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(56,177,237,0.3), transparent)" }} />
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(56,177,237,0.2), transparent)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.04]" style={{ background: "radial-gradient(circle, #38b1ed 0%, transparent 70%)" }} />
        <div className="absolute left-1/2 top-0 bottom-0 w-px opacity-20" style={{ background: "linear-gradient(180deg, transparent, #38b1ed 30%, #38b1ed 70%, transparent)" }} />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#38b1ed]/10 border border-[#38b1ed]/20 text-[#38b1ed] text-xs font-bold uppercase tracking-widest mb-5"
          >
            <Award className="w-3.5 h-3.5" />
            Why Ajhoster Wins
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-display font-extrabold text-white mb-3"
          >
            We Don't Just Compete.{" "}
            <span className="text-gradient">We Dominate.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-[#94A3B8] max-w-lg mx-auto"
          >
            Side-by-side: see exactly what separates Ajhoster from budget hosts and overpriced big names.
          </motion.p>
        </div>

        {/* Score cards */}
        <div className="grid grid-cols-2 gap-4 mb-10 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl p-5 border"
            style={{
              background: "linear-gradient(145deg, rgba(56,177,237,0.1), rgba(0,224,230,0.04))",
              borderColor: "rgba(56,177,237,0.3)",
              boxShadow: "0 0 30px rgba(56,177,237,0.1)",
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-[#38b1ed]/15 flex items-center justify-center">
                <Award className="w-3.5 h-3.5 text-[#38b1ed]" />
              </div>
              <span className="text-sm font-bold text-white">Ajhoster</span>
            </div>
            <div className="text-4xl font-display font-black text-white mb-1">
              8<span className="text-lg text-[#64748B] font-bold">/8</span>
            </div>
            <ScoreBar score={8} total={8} color="linear-gradient(90deg, #38b1ed, #62c8f7)" delay={0.3} />
            <p className="text-xs text-[#38b1ed] font-bold mt-2">All Features Included ✓</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl p-5 border border-white/6 bg-[#0D1526]/50"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center">
                <X className="w-3.5 h-3.5 text-[#64748B]" />
              </div>
              <span className="text-sm font-bold text-[#64748B]">Typical Competitors</span>
            </div>
            <div className="text-4xl font-display font-black text-[#475569] mb-1">
              3<span className="text-lg text-[#334155] font-bold">/8</span>
            </div>
            <ScoreBar score={3} total={8} color="#334155" delay={0.4} />
            <p className="text-xs text-red-400 font-bold mt-2">Missing Key Features ✗</p>
          </motion.div>
        </div>

        {/* Column headers */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-[1fr_auto_1fr] gap-4 mb-2 px-2"
        >
          <div className="text-right">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#38b1ed]">Ajhoster</span>
          </div>
          <div className="w-36" />
          <div className="text-left">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#475569]">Others</span>
          </div>
        </motion.div>

        {/* Comparison rows */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/6 px-4 sm:px-8 py-2"
          style={{ background: "rgba(13,21,38,0.6)", backdropFilter: "blur(12px)" }}
        >
          {rows.map((row, i) => (
            <FeatureRow key={row.feature} row={row} index={i} />
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
        >
          <a
            href="https://clientarea.ajhoster.com/index.php?rp=/store/shared-hosting"
            className="group flex items-center gap-2 px-7 py-3 rounded-xl font-bold text-sm text-black transition-all duration-300 hover:shadow-[0_0_30px_rgba(56,177,237,0.4)] hover:scale-105"
            style={{ background: "linear-gradient(135deg, #38b1ed, #62c8f7)" }}
          >
            Start with Ajhoster Today
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <span className="text-[#64748B] text-sm">
            30-day money-back guarantee · No contracts
          </span>
        </motion.div>
      </div>
    </section>
  );
}
