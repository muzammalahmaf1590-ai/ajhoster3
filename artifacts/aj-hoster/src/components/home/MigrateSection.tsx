import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function MigrateSection() {
  return (
    <section className="py-14 bg-[#FFFFFF] relative border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <div className="text-xs font-bold text-[#38b1ed] uppercase tracking-widest mb-3">Hassle-Free Migration</div>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-[#111827] mb-4 leading-tight">
              Move to Ajhoster in 24 Hours. Free.
            </h2>
            <p className="text-sm text-[#6B7280] font-medium mb-6 leading-relaxed">
              Switch to Ajhoster without any downtime or data loss. Our migration experts handle everything so you can focus on running your business.
            </p>
            
            <div className="space-y-3 mb-7">
              {["Zero Downtime", "All Files Transferred", "Databases Included", "Email Preserved"].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-green-500 shrink-0" />
                  <span className="text-[#111827] font-bold text-sm">{item}</span>
                </div>
              ))}
            </div>

            <a 
              href="https://ajhoster.com/clientarea/submitticket.php"
              className="inline-flex bg-[#111827] hover:bg-black text-white px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5"
            >
              Request Free Migration →
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 relative"
          >
            <div className="space-y-4 relative">
              <div className="absolute top-8 bottom-8 left-8 w-0.5 bg-[#38b1ed]/20 z-0 hidden sm:block" />

              {[
                { num: "01", title: "Request Migration", desc: "Purchase any hosting plan and open a support ticket with your old host details." },
                { num: "02", title: "We Handle Everything", desc: "Our team securely copies all files, databases, and emails to your new server." },
                { num: "03", title: "You Go Live Faster", desc: "Update your nameservers and enjoy your lightning-fast new hosting." }
              ].map((step, i) => (
                <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-4 relative z-10 hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 shrink-0 bg-[#F0F4F8] rounded-2xl flex items-center justify-center text-2xl font-display font-extrabold text-[#38b1ed]">
                    {step.num}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#111827] mb-1">{step.title}</h3>
                    <p className="text-[#6B7280] font-medium text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
