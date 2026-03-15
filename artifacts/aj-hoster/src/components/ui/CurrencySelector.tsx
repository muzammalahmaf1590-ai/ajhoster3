import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { useCurrency, SUPPORTED_CURRENCIES } from "@/contexts/CurrencyContext";

export function CurrencySelector() {
  const { currency, setCurrency, loading } = useCurrency();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        disabled={loading}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold transition-all hover:bg-white/8 border border-transparent hover:border-white/10"
        style={{ color: "#94A3B8" }}
        title="Change currency"
      >
        <span className="text-base leading-none">{currency.flag}</span>
        <span className="hidden sm:block" style={{ color: "#E2E8F0" }}>{currency.code}</span>
        <ChevronDown
          className="w-3 h-3 transition-transform"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", color: "#64748B" }}
        />
      </button>

      {open && (
        <div
          className="absolute top-full right-0 mt-2 w-56 rounded-2xl overflow-hidden shadow-2xl z-[999]"
          style={{
            background: "rgba(8,14,27,0.98)",
            border: "1px solid rgba(255,255,255,0.1)",
            backdropFilter: "blur(20px)",
          }}
        >
          <div className="px-3 py-2 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <p className="text-[10px] text-[#475569] uppercase tracking-widest font-bold">Select Currency</p>
          </div>
          <div className="max-h-72 overflow-y-auto py-1.5">
            {SUPPORTED_CURRENCIES.map(c => (
              <button
                key={c.code}
                onClick={() => { setCurrency(c.code); setOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-white/6 transition-colors text-left"
                style={c.code === currency.code ? { background: "rgba(255,255,255,0.06)" } : {}}
              >
                <span className="text-base">{c.flag}</span>
                <span className="font-bold" style={{ color: c.code === currency.code ? "#00C2C8" : "#E2E8F0" }}>
                  {c.code}
                </span>
                <span className="text-xs text-[#475569] ml-auto">{c.symbol}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
