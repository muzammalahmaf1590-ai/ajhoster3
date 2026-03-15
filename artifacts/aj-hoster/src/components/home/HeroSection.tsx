import { motion } from "framer-motion";
import { Check, Lock, Plus, BarChart2, Mail, Globe, Shield, Zap } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";

const sites = [
  { domain: "mybusiness.com", speed: "0.3s", bars: [3, 5, 4, 7, 6, 5, 8] },
  { domain: "techblog.net", speed: "0.4s", bars: [4, 6, 5, 4, 7, 8, 6] },
  { domain: "mystore.io", speed: "0.2s", bars: [6, 4, 7, 8, 5, 6, 9] },
];

function Sparkline({ bars }: { bars: number[] }) {
  const max = Math.max(...bars);
  return (
    <div className="flex items-end gap-0.5 h-5">
      {bars.map((v, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          animate={{ height: `${(v / max) * 100}%` }}
          transition={{ duration: 0.5, delay: 0.3 + i * 0.04, ease: "easeOut" }}
          className="w-1 bg-[#00C2C8]/70 rounded-sm"
        />
      ))}
    </div>
  );
}

export function HeroSection() {
  const { content } = useContent();
  const h = content.hero;

  return (
    <section className="relative flex items-center pt-32 pb-16 overflow-hidden bg-[#080E1B]">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,194,200,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,194,200,1) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
        <div className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-[#00C2C8]/8 rounded-full blur-[130px]" />
        <div className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] bg-[#00C2C8]/6 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-center">

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="flex flex-col"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold mb-7 w-fit"
            >
              <span className="relative flex w-2 h-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                <span className="relative inline-flex rounded-full w-2 h-2 bg-green-400" />
              </span>
              {h.badgeText}
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-display font-extrabold text-white leading-[1.1] mb-5 tracking-tight">
              <motion.span initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.55 }} className="block">
                {h.headline1}
              </motion.span>
              <motion.span initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.33, duration: 0.55 }} className="block">
                {h.headline2}
              </motion.span>
              <motion.span initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.46, duration: 0.55 }} className="block text-gradient">
                {h.headline3}
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-base text-[#94A3B8] mb-7 max-w-xl leading-relaxed"
            >
              {h.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.68 }}
              className="grid grid-cols-2 gap-x-5 gap-y-2 mb-8"
            >
              {h.featureItems.map((f, i) => (
                <div key={i} className="flex items-center gap-2 text-[#CBD5E1] text-sm font-medium">
                  <span className="w-4 h-4 rounded-full bg-[#00C2C8]/15 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 text-[#00C2C8]" strokeWidth={3} />
                  </span>
                  {f}
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.78 }}
              className="flex flex-col sm:flex-row gap-3 mb-10"
            >
              <a
                href={h.ctaPrimaryLink}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-extrabold text-sm text-black transition-all duration-300 hover:-translate-y-1 glow-teal"
                style={{ background: "linear-gradient(135deg,#00C2C8,#00E0E6)" }}
              >
                <Zap className="w-4 h-4" />
                {h.ctaPrimaryText}
              </a>
              <a
                href={h.ctaSecondaryLink}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-bold text-sm text-white border border-white/15 hover:bg-white/5 hover:border-white/25 transition-all duration-300 hover:-translate-y-1"
              >
                {h.ctaSecondaryText}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap gap-6 pt-5 border-t border-white/8"
            >
              {[
                { val: "100K+", label: "Websites Hosted" },
                { val: "99.9%", label: "Uptime SLA" },
                { val: "4.9★", label: "Customer Rating" },
                { val: "24/7", label: "Live Support" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-base font-display font-bold text-white leading-none">{s.val}</div>
                  <div className="text-xs text-[#64748B] mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="relative flex items-center justify-center lg:h-[560px]"
          >
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-80 h-80 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #00C2C8 0%, transparent 70%)" }} />
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="relative z-10 w-full max-w-[500px]"
            >
              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  boxShadow: "0 0 0 1px rgba(0,194,200,0.2), 0 32px 70px rgba(0,0,0,0.65), 0 0 50px rgba(0,194,200,0.1)",
                }}
              >
                <div className="bg-[#060A14] border-b border-white/8 px-4 py-2.5 flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  </div>
                  <div className="flex-1 bg-[#0D1526] rounded-md px-3 py-1 flex items-center gap-1.5 justify-center border border-white/6 max-w-[220px] mx-auto">
                    <Lock className="w-2.5 h-2.5 text-green-400 shrink-0" />
                    <span className="text-[10px] text-[#94A3B8] font-mono truncate">dashboard.ajhoster.com</span>
                  </div>
                </div>

                <div className="bg-[#0A0F1E] flex" style={{ minHeight: 340 }}>
                  <div className="w-11 shrink-0 bg-[#060A14] border-r border-white/6 flex flex-col items-center pt-4 gap-4">
                    {[Globe, BarChart2, Shield, Mail].map((Icon, i) => (
                      <div
                        key={i}
                        className={`w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer transition-colors ${i === 0 ? "bg-[#00C2C8]/20" : "hover:bg-white/5"}`}
                      >
                        <Icon className={`w-3.5 h-3.5 ${i === 0 ? "text-[#00C2C8]" : "text-[#4B5563]"}`} />
                      </div>
                    ))}
                  </div>

                  <div className="flex-1 p-4 flex flex-col gap-3 min-w-0">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-white font-bold text-sm">My Websites</div>
                        <div className="text-[10px] text-[#94A3B8]">3 active · All running</div>
                      </div>
                      <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold text-[#00C2C8] border border-[#00C2C8]/30 bg-[#00C2C8]/8 hover:bg-[#00C2C8]/15 transition-colors">
                        <Plus className="w-2.5 h-2.5" /> Add Site
                      </button>
                    </div>

                    <div className="flex flex-col gap-2">
                      {sites.map((site, i) => (
                        <motion.div
                          key={site.domain}
                          initial={{ opacity: 0, x: 8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + i * 0.1, duration: 0.35 }}
                          className="flex items-center gap-3 bg-[#0D1526] rounded-xl px-3 py-2.5 border border-white/5 hover:border-[#00C2C8]/25 transition-colors cursor-pointer group"
                        >
                          <div className="relative w-2 h-2 shrink-0">
                            <div className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-50" />
                            <div className="relative w-2 h-2 rounded-full bg-green-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-white text-xs font-bold truncate group-hover:text-[#00C2C8] transition-colors">{site.domain}</div>
                            <div className="text-[10px] text-green-400 font-mono">Online</div>
                          </div>
                          <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-400/10 border border-amber-400/20 shrink-0">
                            <Zap className="w-2.5 h-2.5 text-amber-400" />
                            <span className="text-[10px] font-bold text-amber-400">{site.speed}</span>
                          </div>
                          <Sparkline bars={site.bars} />
                        </motion.div>
                      ))}
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.45 }}
                      className="grid grid-cols-3 gap-2 mt-1"
                    >
                      {[
                        { label: "Bandwidth", used: 64, unit: "GB", color: "#00C2C8" },
                        { label: "Storage", used: 21, unit: "GB", color: "#818CF8" },
                        { label: "Uptime", used: 99.98, unit: "%", color: "#4ADE80", noBar: true },
                      ].map((m) => (
                        <div key={m.label} className="bg-[#0D1526] rounded-xl p-2.5 border border-white/5">
                          <div className="text-[9px] text-[#64748B] font-bold uppercase tracking-wider mb-1.5">{m.label}</div>
                          {m.noBar ? (
                            <div className="text-sm font-display font-bold" style={{ color: m.color }}>{m.used}%</div>
                          ) : (
                            <>
                              <div className="text-xs font-bold text-white mb-1.5">{m.used}<span className="text-[9px] text-[#64748B] ml-0.5">{m.unit}</span></div>
                              <div className="w-full h-1 rounded-full bg-white/8 overflow-hidden">
                                <motion.div
                                  className="h-full rounded-full"
                                  style={{ backgroundColor: m.color }}
                                  initial={{ width: 0 }}
                                  animate={{ width: `${m.used}%` }}
                                  transition={{ duration: 0.9, delay: 0.55 }}
                                />
                              </div>
                            </>
                          )}
                        </div>
                      ))}
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="flex items-center justify-between px-3 py-2 bg-[#060A14] rounded-xl border border-white/5 mt-auto"
                    >
                      <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                        <span className="text-[10px] text-[#94A3B8]">All services operational</span>
                      </div>
                      <span className="text-[10px] font-mono text-[#00C2C8] font-bold">LiteSpeed ⚡</span>
                    </motion.div>
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
                className="absolute -top-4 -right-3 sm:-right-8 bg-[#0D1526]/95 backdrop-blur-sm border border-[#00C2C8]/30 px-3 py-2 rounded-xl shadow-[0_0_20px_rgba(0,194,200,0.12)] flex items-center gap-2 z-20"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80] animate-pulse" />
                <div className="text-white font-bold text-xs whitespace-nowrap">{h.uptimeBadge}</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.8 }}
                className="absolute -bottom-3 -left-3 sm:-left-8 bg-[#0D1526]/95 backdrop-blur-sm border border-amber-400/30 px-3 py-2 rounded-xl shadow-[0_0_20px_rgba(251,191,36,0.1)] flex items-center gap-2 z-20"
              >
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <div className="text-amber-400 font-bold text-xs whitespace-nowrap">{h.speedBadge}</div>
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
