import { motion, useInView, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Check, Zap, ArrowRight, Star } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";
import { useCurrency } from "@/contexts/CurrencyContext";
import type { HostingPlan } from "@/lib/defaultContent";

function AnimatedPrice({ pkrAmount }: { pkrAmount: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { formatPrice, currency, rates } = useCurrency();
  const rate = rates[currency.code] ?? 1;
  const targetVal = pkrAmount * rate;
  const count = useMotionValue(0);
  const spring = useSpring(count, { duration: 1000, bounce: 0 });
  const display = useTransform(spring, (v) => {
    if (currency.code === "PKR" || targetVal >= 100) return Math.round(v).toLocaleString();
    return v.toFixed(2);
  });
  useEffect(() => { if (isInView) count.set(targetVal); }, [isInView, targetVal]);
  return <motion.span ref={ref}>{display}</motion.span>;
}

function PlanCard({ plan, index, isAnnual }: { plan: HostingPlan; index: number; isAnnual: boolean }) {
  const { currency } = useCurrency();
  const pkrPrice = plan.priceMonthly
    ? isAnnual
      ? (plan.priceAnnual ?? plan.priceMonthly * 0.7)
      : plan.priceMonthly
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={!plan.highlight ? { y: -6 } : {}}
      className="relative flex flex-col rounded-2xl overflow-hidden"
      style={
        plan.highlight
          ? {
              background: "linear-gradient(160deg, #0D2035 0%, #091829 100%)",
              border: "1px solid rgba(56,177,237,0.4)",
              boxShadow: "0 0 0 1px rgba(56,177,237,0.1), 0 24px 60px rgba(56,177,237,0.12), 0 8px 24px rgba(0,0,0,0.5)",
              transform: "scale(1.04)",
              zIndex: 10,
            }
          : {
              background: "rgba(13,21,38,0.8)",
              border: "1px solid rgba(255,255,255,0.07)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
            }
      }
    >
      <div
        className="h-1 w-full"
        style={{
          background: plan.highlight
            ? "linear-gradient(90deg, #38b1ed, #62c8f7)"
            : "rgba(255,255,255,0.06)",
        }}
      />

      {plan.highlight && (
        <div className="absolute top-4 right-4">
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#38b1ed]/15 text-[#38b1ed] border border-[#38b1ed]/30">
            <Star className="w-2.5 h-2.5 fill-[#38b1ed]" />
            Most Popular
          </div>
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        <div className="mb-5">
          <h3 className="text-base font-extrabold text-white mb-1">{plan.name}</h3>
          <p className="text-xs text-[#64748B]">{plan.tagline}</p>
        </div>

        <div className="mb-6">
          {pkrPrice !== null ? (
            <>
              <div className="flex items-end gap-0.5 leading-none">
                <span className="text-lg font-bold text-[#38b1ed] leading-none mb-2">{currency.symbol}</span>
                <span className="text-5xl font-display font-black text-white tracking-tighter leading-none">
                  <AnimatedPrice pkrAmount={pkrPrice} />
                </span>
                <span className="text-[#475569] text-sm font-medium leading-none mb-2 ml-1">/mo</span>
              </div>
              <AnimatePresence>
                {isAnnual && (
                  <motion.p
                    key="annual-note"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-xs text-emerald-400 font-semibold mt-2"
                  >
                    Billed annually — save 30%
                  </motion.p>
                )}
              </AnimatePresence>
            </>
          ) : (
            <div className="text-5xl font-display font-black text-white tracking-tighter leading-none">Custom</div>
          )}
        </div>

        <a
          href={plan.link}
          className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 mb-6 group/btn"
          style={
            plan.highlight
              ? {
                  background: "linear-gradient(135deg, #38b1ed 0%, #62c8f7 100%)",
                  color: "#000",
                  boxShadow: "0 4px 20px rgba(56,177,237,0.35)",
                }
              : {
                  background: "transparent",
                  color: "#38b1ed",
                  border: "1px solid rgba(56,177,237,0.3)",
                }
          }
        >
          {plan.highlight && <Zap className="w-3.5 h-3.5" />}
          {plan.cta}
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
        </a>

        <div className="h-px w-full mb-5" style={{ background: "rgba(255,255,255,0.07)" }} />

        <ul className="space-y-3 flex-1">
          {plan.features.map((feat, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -6 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 + i * 0.04 }}
              className="flex items-start gap-2.5"
            >
              <Check
                className="w-3.5 h-3.5 mt-0.5 shrink-0"
                style={{ color: plan.highlight ? "#38b1ed" : "#334E68" }}
                strokeWidth={2.5}
              />
              <span className="text-sm leading-snug" style={{ color: plan.highlight ? "#CBD5E1" : "#64748B" }}>
                {feat}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export function HostingPlans() {
  const [isAnnual, setIsAnnual] = useState(false);
  const { content } = useContent();
  const { plans, sectionTitle, sectionSubtitle } = content.hostingPlans;

  return (
    <section className="py-20 bg-[#080E1B] relative overflow-hidden" id="hosting-plans">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(56,177,237,0.25), transparent)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full opacity-[0.07]" style={{ background: "radial-gradient(ellipse, #38b1ed 0%, transparent 70%)", filter: "blur(80px)" }} />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="text-center max-w-xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#38b1ed]/10 border border-[#38b1ed]/20 text-[#38b1ed] text-xs font-bold uppercase tracking-widest mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#38b1ed] animate-pulse" />
            Transparent Pricing
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-3xl md:text-4xl font-display font-extrabold text-white mb-3"
          >
            {sectionTitle}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            className="text-sm text-[#64748B] mb-8"
          >
            {sectionSubtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-3 bg-[#0D1526] border border-white/8 rounded-full px-4 py-2"
          >
            <button
              onClick={() => setIsAnnual(false)}
              className={`text-sm font-bold transition-colors px-3 py-1 rounded-full ${!isAnnual ? "bg-[#38b1ed]/15 text-white" : "text-[#475569]"}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`text-sm font-bold transition-colors px-3 py-1 rounded-full flex items-center gap-1.5 ${isAnnual ? "bg-[#38b1ed]/15 text-white" : "text-[#475569]"}`}
            >
              Annual
              <span className="text-[10px] font-extrabold bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/25">
                –30%
              </span>
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
          {plans.map((plan, i) => (
            <PlanCard key={plan.name} plan={plan} index={i} isAnnual={isAnnual} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 flex flex-wrap items-center justify-center gap-8"
        >
          {[
            { icon: "🔒", label: "30-Day Money-Back" },
            { icon: "⚡", label: "Instant Activation" },
            { icon: "🌐", label: "99.9% Uptime SLA" },
            { icon: "💬", label: "24/7 Live Support" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="flex items-center gap-2 text-sm text-[#475569] font-medium"
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
