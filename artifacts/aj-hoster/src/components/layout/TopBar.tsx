import { useState, useEffect } from "react";
import { Phone, Mail, Zap } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";
import { CurrencySelector } from "@/components/ui/CurrencySelector";

export function TopBar() {
  const { content } = useContent();
  const { promoText, promoCode, phone, email } = content.topbar;

  const [beat, setBeat] = useState(0);
  const [promoVisible, setPromoVisible] = useState(true);
  const [promoIdx, setPromoIdx] = useState(0);

  const promos = [promoText];

  useEffect(() => {
    const id = setInterval(() => {
      setPromoVisible(false);
      const timer = setTimeout(() => {
        setPromoIdx((i) => (i + 1) % promos.length);
        setPromoVisible(true);
      }, 350);
      return () => clearTimeout(timer);
    }, 4500);
    return () => clearInterval(id);
  }, [promoText]);

  useEffect(() => {
    const id = setInterval(() => setBeat((b) => (b + 1) % 8), 600);
    return () => clearInterval(id);
  }, []);

  const barHeights = [6, 9, 12, 9, 6, 10, 7, 11];

  const sharedStyle = {
    background: "linear-gradient(90deg,#030712 0%,#070D1A 50%,#030712 100%)",
    borderBottom: "1px solid rgba(56,177,237,0.12)",
  };

  const shimmer = (
    <div
      className="absolute top-0 left-0 right-0 h-px pointer-events-none"
      style={{ background: "linear-gradient(90deg,transparent 0%,rgba(56,177,237,0.3) 30%,rgba(56,177,237,0.5) 50%,rgba(56,177,237,0.3) 70%,transparent 100%)" }}
    />
  );

  const offerBadge = (
    <div
      className="flex items-center gap-1 px-2 py-0.5 rounded-full shrink-0"
      style={{ background: "linear-gradient(135deg,rgba(56,177,237,0.2),rgba(0,224,230,0.1))", border: "1px solid rgba(56,177,237,0.25)" }}
    >
      <Zap className="w-2.5 h-2.5 text-[#38b1ed]" strokeWidth={2.5} />
      <span className="text-[9px] font-black text-[#38b1ed] uppercase tracking-[0.12em]">Offer</span>
    </div>
  );

  function renderPromo(text: string) {
    if (!promoCode || !text || !text.includes(promoCode)) {
      return <span className="text-[#94A3B8]">{text}</span>;
    }
    const parts = text.split(promoCode);
    return (
      <>
        {parts.map((part, i) => (
          <span key={i}>
            <span className="text-[#94A3B8]">{part}</span>
            {i < parts.length - 1 && (
              <span
                className="inline-flex items-center px-1.5 py-0 rounded font-black text-[10px] text-black mx-0.5 tracking-wide"
                style={{ background: "linear-gradient(90deg,#38b1ed,#00e0e6)", verticalAlign: "middle" }}
              >
                {promoCode}
              </span>
            )}
          </span>
        ))}
      </>
    );
  }

  return (
    <>
      {/* ── MOBILE: promo left · currency right ── */}
      <div
        className="flex md:hidden w-full items-center justify-between relative overflow-visible"
        style={{ ...sharedStyle, height: "36px" }}
      >
        {shimmer}
        {/* Promo */}
        <div className="flex items-center gap-2 px-3 min-w-0 overflow-hidden">
          {offerBadge}
          <span
            className="text-[10px] font-medium truncate transition-all duration-300"
            style={{
              opacity: promoVisible ? 1 : 0,
              transform: promoVisible ? "translateY(0)" : "translateY(-4px)",
            }}
          >
            {renderPromo(promos[promoIdx])}
          </span>
        </div>
        {/* Currency selector */}
        <div className="shrink-0 pr-2">
          <CurrencySelector />
        </div>
      </div>

      {/* ── DESKTOP: full 3-column bar ── */}
      <div
        className="hidden md:flex w-full items-center relative overflow-visible"
        style={{ ...sharedStyle, height: "40px" }}
      >
        {shimmer}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center w-full h-full">

          {/* LEFT: Live status */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.15em]">Live</span>
            </div>

            <div className="w-px h-3.5 bg-white/8 shrink-0" />

            <div className="flex items-end gap-[2px] h-3.5">
              {barHeights.map((h, i) => (
                <div
                  key={i}
                  className="w-[3px] rounded-sm transition-all duration-300"
                  style={{
                    height: `${h}px`,
                    background:
                      i === beat % barHeights.length
                        ? "#38b1ed"
                        : i < beat % barHeights.length
                        ? "rgba(56,177,237,0.45)"
                        : "rgba(255,255,255,0.08)",
                  }}
                />
              ))}
            </div>

            <div className="w-px h-3.5 bg-white/8 shrink-0" />

            <span className="text-[10px] text-[#475569] font-mono tracking-wide">99.98% uptime</span>
          </div>

          {/* CENTER: Promo */}
          <div className="flex-1 flex items-center justify-center px-6 min-w-0 overflow-hidden">
            <div className="flex items-center gap-2.5">
              {offerBadge}
              <span
                className="text-[11px] font-medium truncate max-w-[340px] transition-all duration-300"
                style={{
                  opacity: promoVisible ? 1 : 0,
                  transform: promoVisible ? "translateY(0)" : "translateY(-4px)",
                }}
              >
                {renderPromo(promos[promoIdx])}
              </span>
            </div>
          </div>

          {/* RIGHT: Currency · Phone · Email */}
          <div className="flex items-center gap-1 shrink-0">

            {/* Currency Selector */}
            <CurrencySelector />

            <div className="w-px h-3.5 bg-white/8 mx-1 shrink-0" />

            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] text-[#64748B] font-mono transition-all duration-200 hover:text-[#38b1ed]"
              style={{ border: "1px solid transparent" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(56,177,237,0.2)";
                (e.currentTarget as HTMLElement).style.background = "rgba(56,177,237,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "transparent";
                (e.currentTarget as HTMLElement).style.background = "transparent";
              }}
            >
              <Phone className="w-3 h-3 text-[#38b1ed] shrink-0" />
              {phone}
            </a>

            <div className="w-px h-3.5 bg-white/8 mx-0.5" />

            <a
              href={`mailto:${email}`}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] text-[#64748B] transition-all duration-200 hover:text-[#38b1ed]"
              style={{ border: "1px solid transparent" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(56,177,237,0.2)";
                (e.currentTarget as HTMLElement).style.background = "rgba(56,177,237,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "transparent";
                (e.currentTarget as HTMLElement).style.background = "transparent";
              }}
            >
              <Mail className="w-3 h-3 text-[#38b1ed] shrink-0" />
              {email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
