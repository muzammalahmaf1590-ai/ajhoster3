import { motion } from "framer-motion";

const techRow1 = [
  { name: "cPanel", icon: "⚙️" },
  { name: "LiteSpeed", icon: "🚀" },
  { name: "CloudFlare", icon: "☁️" },
  { name: "WordPress", icon: "📝" },
  { name: "Let's Encrypt", icon: "🔒" },
  { name: "DirectAdmin", icon: "🛡️" },
];

const techRow2 = [
  { name: "NVMe SSD", icon: "💽" },
  { name: "Linux", icon: "🐧" },
  { name: "Softaculous", icon: "📦" },
  { name: "Imunify360", icon: "🛡️" },
  { name: "JetBackup", icon: "💾" },
  { name: "PHP 8.x", icon: "🐘" },
];

export function TechStack() {
  return (
    <section className="py-14 bg-[#0D1526] overflow-hidden relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <p className="text-center text-xs font-bold text-[#38b1ed] uppercase tracking-widest mb-2">
          Our Infrastructure
        </p>
        <h2 className="text-center text-2xl md:text-3xl font-display font-bold text-white">
          Powered by Enterprise-Grade Technology
        </h2>
      </div>
      
      <div className="relative w-full flex flex-col gap-4 overflow-hidden group">
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes scrollLeft {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          @keyframes scrollRight {
            from { transform: translateX(-50%); }
            to { transform: translateX(0); }
          }
          .animate-scroll-left {
            animation: scrollLeft 35s linear infinite;
            display: flex;
            width: max-content;
          }
          .animate-scroll-right {
            animation: scrollRight 35s linear infinite;
            display: flex;
            width: max-content;
          }
          .group:hover .animate-scroll-left,
          .group:hover .animate-scroll-right {
            animation-play-state: paused;
          }
        `}} />
        
        <div className="animate-scroll-left gap-4 px-2">
          {[...techRow1, ...techRow1, ...techRow1, ...techRow1].map((tech, i) => (
            <div 
              key={`row1-${i}`}
              className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#080E1B] border border-[#38b1ed]/15 hover:border-[#38b1ed]/40 transition-all duration-300 min-w-[160px] justify-center"
            >
              <span className="text-xl drop-shadow-sm">{tech.icon}</span>
              <span className="text-sm font-bold text-white/90">{tech.name}</span>
            </div>
          ))}
        </div>

        <div className="animate-scroll-right gap-4 px-2">
          {[...techRow2, ...techRow2, ...techRow2, ...techRow2].map((tech, i) => (
            <div 
              key={`row2-${i}`}
              className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#080E1B] border border-[#38b1ed]/15 hover:border-[#38b1ed]/40 transition-all duration-300 min-w-[160px] justify-center"
            >
              <span className="text-xl drop-shadow-sm">{tech.icon}</span>
              <span className="text-sm font-bold text-white/90">{tech.name}</span>
            </div>
          ))}
        </div>
        
        <div className="absolute top-0 left-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-[#0D1526] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-[#0D1526] to-transparent z-10 pointer-events-none" />
      </div>
    </section>
  );
}
