import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";

export function Testimonials() {
  const { content } = useContent();
  const t = content.testimonials;

  return (
    <section className="py-14 bg-[#F0F4F8] relative overflow-hidden border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-sm flex flex-wrap justify-around items-center p-4 mb-10 border border-gray-100"
        >
          <div className="text-center px-4 py-2">
            <div className="text-2xl font-display font-bold text-[#38b1ed] mb-0.5">{t.statRating}</div>
            <div className="text-[#111827] font-bold text-xs">Rating</div>
          </div>
          <div className="w-px h-8 bg-gray-200 hidden sm:block" />
          <div className="text-center px-4 py-2">
            <div className="text-2xl font-display font-bold text-[#38b1ed] mb-0.5">{t.statCustomers}</div>
            <div className="text-[#111827] font-bold text-xs">Customers</div>
          </div>
          <div className="w-px h-8 bg-gray-200 hidden md:block" />
          <div className="text-center px-4 py-2">
            <div className="text-2xl font-display font-bold text-[#38b1ed] mb-0.5">Verified</div>
            <div className="text-[#111827] font-bold text-xs">All Reviews</div>
          </div>
          <div className="w-px h-8 bg-gray-200 hidden sm:block" />
          <div className="text-center px-4 py-2">
            <div className="text-2xl font-display font-bold text-[#38b1ed] mb-0.5">{t.statRenewal}</div>
            <div className="text-[#111827] font-bold text-xs">Renewal Rate</div>
          </div>
        </motion.div>

        <div className="text-center max-w-2xl mx-auto mb-8">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl font-display font-bold text-[#111827] mb-3"
          >
            {t.sectionTitle.split(" ").slice(0, -2).join(" ")}{" "}
            <span className="text-[#38b1ed]">{t.sectionTitle.split(" ").slice(-2).join(" ")}</span>
          </motion.h2>
          <p className="text-sm text-[#6B7280] font-medium">{t.sectionSubtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {t.items.map((test, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-6 relative overflow-hidden group transition-all duration-300 shadow-sm hover:shadow-md border border-gray-100 flex flex-col h-full"
            >
              <div className="absolute top-3 right-5 text-[100px] font-serif leading-none text-[#38b1ed]/8 select-none pointer-events-none">❝</div>

              <div className="relative z-10 flex-1 flex flex-col">
                <p className="text-[#4B5563] leading-relaxed font-medium mb-5 text-sm flex-1">
                  "{test.text}"
                </p>

                <div className="flex text-amber-400 mb-4 gap-0.5">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                </div>

                <div className="h-px bg-gray-100 w-full mb-4" />

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#111827] flex items-center justify-center text-white font-bold text-sm shadow-sm">
                    {test.initials}
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-[#111827] text-sm">{test.name}</div>
                    <div className="text-xs text-[#6B7280] font-medium">{test.role}</div>
                  </div>
                  <div className="text-[#38b1ed] text-xs font-bold">✓ Verified</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
