import { motion } from "framer-motion";

const locations = [
  { name: "Karachi, PK", latency: "50ms", top: "48%", left: "68%" },
  { name: "London, UK", latency: "20ms", top: "24%", left: "48%" },
  { name: "New York, USA", latency: "15ms", top: "33%", left: "24%" },
  { name: "Singapore", latency: "30ms", top: "54%", left: "76%" },
  { name: "Frankfurt, DE", latency: "18ms", top: "22%", left: "50%" },
];

export function ServerLocations() {
  return (
    <section className="py-14 bg-[#080E1B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-10">
          <motion.h2 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl font-display font-bold text-white mb-3"
          >
            Global Data Center Network
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-sm text-[#94A3B8]"
          >
            Deploy in multiple regions for blazing-fast speeds worldwide.
          </motion.p>
        </div>

        <div className="relative w-full max-w-4xl mx-auto mb-10 aspect-[2/1]">
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <svg viewBox="0 0 1000 500" className="w-full h-full opacity-15" style={{fill: 'none', stroke: '#38b1ed', strokeWidth: '0.5'}}>
              <path d="M50,80 L80,60 L120,70 L160,90 L180,130 L200,160 L220,200 L200,250 L180,280 L160,260 L130,280 L100,260 L80,240 L60,210 L40,180 L30,140 L50,80 Z" />
              <path d="M200,280 L240,270 L270,290 L280,330 L270,380 L250,420 L230,440 L210,430 L200,400 L190,360 L190,320 L200,280 Z" />
              <path d="M440,60 L480,50 L520,70 L530,110 L510,140 L490,150 L470,140 L450,120 L440,90 L440,60 Z" />
              <path d="M450,160 L490,150 L530,160 L550,200 L560,250 L550,300 L530,350 L500,380 L470,370 L450,340 L440,290 L440,240 L450,190 L450,160 Z" />
              <path d="M540,50 L620,40 L720,50 L800,80 L850,120 L870,170 L830,200 L780,190 L720,180 L680,200 L660,240 L630,250 L600,220 L570,200 L550,160 L540,110 L540,50 Z" />
              <path d="M760,310 L820,300 L870,320 L880,370 L860,410 L820,420 L780,410 L760,380 L750,340 L760,310 Z" />
            </svg>
          </div>

          {locations.map((loc, i) => (
            <motion.div
              key={loc.name}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.18, type: "spring" }}
              className="absolute group z-10"
              style={{ top: loc.top, left: loc.left }}
            >
              <div className="relative flex items-center justify-center cursor-pointer">
                <div className="absolute w-9 h-9 bg-[#38b1ed]/30 rounded-full animate-ping" />
                <div className="relative w-3 h-3 bg-[#38b1ed] rounded-full shadow-[0_0_8px_#38b1ed]" />
                <div className="absolute bottom-full mb-2 -translate-x-1/2 left-1/2 bg-[#0D1526] border border-[#38b1ed]/30 px-2.5 py-1.5 rounded-lg whitespace-nowrap z-20 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <div className="font-bold text-white text-xs">{loc.name}</div>
                  <div className="text-[#38b1ed] text-[10px] font-mono">{loc.latency}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 max-w-4xl mx-auto mb-10">
          {locations.map((loc, i) => (
            <div key={i} className="bg-[#0D1526] border border-[#1E2D4A] rounded-xl p-3 text-center">
              <div className="text-white font-bold mb-0.5 text-xs">{loc.name}</div>
              <div className="text-[#38b1ed] font-mono text-xs font-semibold">{loc.latency}</div>
              <div className="flex items-center justify-center gap-1 mt-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <div className="text-[10px] text-green-400 font-bold uppercase tracking-wider">Online</div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#0D1526] border border-[#1E2D4A] rounded-2xl p-4 max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row justify-around items-center gap-4 divide-y md:divide-y-0 md:divide-x divide-[#1E2D4A]">
            {[
              { val: "200+", label: "PoPs" },
              { val: "99.98%", label: "Uptime" },
              { val: "6", label: "Continents" },
              { val: "<100ms", label: "Avg Latency", teal: true },
            ].map((s) => (
              <div key={s.label} className="text-center w-full pt-3 md:pt-0 first:pt-0">
                <div className={`text-xl font-bold mb-0.5 ${s.teal ? "text-[#38b1ed]" : "text-white"}`}>{s.val}</div>
                <div className="text-[10px] text-[#94A3B8] uppercase tracking-wider font-bold">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
