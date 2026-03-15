import { Phone, Mail } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";

export function TopBar() {
  const { content } = useContent();
  const { promoText, phone, email } = content.topbar;

  return (
    <div className="bg-[#00C2C8]/10 border-b border-[#00C2C8]/20 text-sm hidden md:block w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between">

        <div className="flex-1 flex items-center overflow-hidden mr-4">
          <div className="bg-[#00C2C8]/20 text-[#00C2C8] text-[10px] px-2 py-0.5 rounded-sm mr-3 uppercase tracking-wider font-bold whitespace-nowrap z-10 relative shrink-0">
            PROMO
          </div>
          <div className="relative flex overflow-x-hidden w-full whitespace-nowrap">
            <div className="animate-marquee inline-block text-foreground/80 font-medium">
              {promoText}
            </div>
            <div className="absolute top-0 animate-marquee2 inline-block text-foreground/80 font-medium pl-[100%]">
              {promoText}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 text-muted-foreground font-medium shrink-0">
          <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-[#00C2C8] transition-colors">
            <Phone className="w-3.5 h-3.5" />
            {phone}
          </a>
          <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-[#00C2C8] transition-colors">
            <Mail className="w-3.5 h-3.5" />
            {email}
          </a>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes marquee2 {
          0% { transform: translateX(100%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee { animation: marquee 25s linear infinite; }
        .animate-marquee2 { animation: marquee2 25s linear infinite; }
      `}} />
    </div>
  );
}
