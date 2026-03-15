import { motion } from "framer-motion";
import { ArrowRight, Zap, ShieldCheck, Globe2 } from "lucide-react";
import { Link } from "wouter";
import { useContent } from "@/contexts/ContentContext";

export function CtaSection() {
  const { content } = useContent();
  const c = content.cta;

  return (
    <section className="bg-[#080E1B] relative">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="w-full"
      >
        <div className="relative overflow-hidden w-full gradient-teal rounded-none">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-0">
            <h1 className="text-[28vw] font-display font-black text-white/10 whitespace-nowrap select-none">HOSTING</h1>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
            <div className="grid lg:grid-cols-2 gap-10 items-center">

              <div className="text-left">
                <h2 className="text-3xl md:text-5xl font-display font-black text-black mb-4 leading-tight tracking-tight">
                  {c.title}
                </h2>
                <p className="text-base md:text-lg text-black/75 max-w-xl mb-7 font-bold leading-relaxed">
                  {c.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                  <a
                    href={c.ctaPrimaryLink}
                    className="px-7 py-3.5 rounded-xl bg-black text-white font-extrabold text-base hover:bg-gray-900 transition-all shadow-[0_10px_25px_rgba(0,0,0,0.25)] flex items-center justify-center gap-2 hover:-translate-y-0.5"
                  >
                    {c.ctaPrimaryText} <ArrowRight className="w-4 h-4 text-[#00C2C8]" />
                  </a>
                  <Link
                    href={c.ctaSecondaryLink}
                    className="px-7 py-3.5 rounded-xl bg-transparent border-2 border-black/20 text-black font-extrabold text-base hover:border-black hover:bg-black/5 transition-all flex items-center justify-center hover:-translate-y-0.5"
                  >
                    {c.ctaSecondaryText}
                  </Link>
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:items-end">
                {[
                  { Icon: Zap, label: "Setup in minutes" },
                  { Icon: ShieldCheck, label: "30-day money back" },
                  { Icon: Globe2, label: "Global CDN included" },
                ].map(({ Icon, label }) => (
                  <div key={label} className="bg-white/20 backdrop-blur-md border border-white/30 rounded-xl p-3 flex items-center gap-3 shadow-md w-full max-w-sm hover:-translate-y-0.5 transition-transform">
                    <div className="w-9 h-9 rounded-full bg-black flex items-center justify-center shrink-0">
                      <Icon className="w-4.5 h-4.5 text-[#00C2C8]" />
                    </div>
                    <div className="text-black font-extrabold text-sm">{label}</div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
