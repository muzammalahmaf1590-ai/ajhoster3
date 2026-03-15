import { motion, AnimatePresence } from "framer-motion";
import { Search, CheckCircle2, XCircle, AlertCircle, Globe, ArrowRight, Zap } from "lucide-react";
import { useState, useRef } from "react";

const TLDS = [".com", ".net", ".org", ".pk", ".info", ".co", ".io", ".tech"];

const TLD_PRICES: Record<string, string> = {
  ".com": "9.99",
  ".net": "10.99",
  ".org": "8.99",
  ".pk": "3.99",
  ".info": "5.99",
  ".co": "24.99",
  ".io": "39.99",
  ".tech": "9.99",
};

type ResultState = {
  available: boolean | null;
  loading: boolean;
};

const POPULAR = [
  { tld: ".com", price: "$9.99" },
  { tld: ".pk", price: "$3.99" },
  { tld: ".io", price: "$39.99" },
  { tld: ".net", price: "$10.99" },
  { tld: ".tech", price: "$9.99" },
];

export function DomainSearch() {
  const [domain, setDomain] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [results, setResults] = useState<Record<string, ResultState>>({});
  const inputRef = useRef<HTMLInputElement>(null);

  const getBaseDomain = (raw: string) => {
    let base = raw.trim().toLowerCase().replace(/^www\./, "");
    const extMatch = base.match(/(\.[a-z]+)$/);
    if (extMatch && TLDS.includes(extMatch[1])) base = base.replace(extMatch[1], "");
    return base;
  };

  const handleSearch = async (e?: React.FormEvent, overrideDomain?: string) => {
    if (e) e.preventDefault();
    const raw = overrideDomain ?? domain;
    const base = getBaseDomain(raw);
    if (!base) return;

    const initial = Object.fromEntries(TLDS.map((t) => [t, { available: null, loading: true }]));
    setResults(initial);
    setHasSearched(true);

    await Promise.all(
      TLDS.map(async (tld) => {
        try {
          const full = `${base}${tld}`;
          const res = await fetch(`/api/domains/check?domain=${encodeURIComponent(full)}`);
          if (!res.ok) throw new Error();
          const data = await res.json();
          setResults((prev) => ({ ...prev, [tld]: { available: data.available, loading: false } }));
        } catch {
          setResults((prev) => ({ ...prev, [tld]: { available: null, loading: false } }));
        }
      })
    );
  };

  const baseDomainName = hasSearched ? getBaseDomain(domain) : "";

  const availableCount = Object.values(results).filter((r) => !r.loading && r.available === true).length;
  const checkedCount = Object.values(results).filter((r) => !r.loading).length;

  return (
    <section className="relative py-20 bg-[#060A14] overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-[0.06]"
          style={{ background: "radial-gradient(circle, #00C4CA, transparent 70%)", animation: "pulse 6s ease-in-out infinite" }}
        />
        <div
          className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.06]"
          style={{ background: "radial-gradient(circle, #00C4CA, transparent 70%)", animation: "pulse 8s ease-in-out infinite 2s" }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,196,202,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,196,202,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00C4CA]/10 border border-[#00C4CA]/30 text-[#00C4CA] text-xs font-bold uppercase tracking-widest mb-5">
            <Zap className="w-3 h-3" /> Instant Domain Availability
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-3">
            Find Your{" "}
            <span className="relative inline-block">
              <span className="text-[#00C4CA]">Perfect Domain</span>
              <span
                className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                style={{ background: "linear-gradient(90deg, #00C4CA, #00E5EA)" }}
              />
            </span>
          </h2>
          <p className="text-[#94A3B8] text-lg">Type any name — we'll scan 8 extensions in real time</p>
        </motion.div>

        {/* Search Bar */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSearch}
          className="relative mb-6"
        >
          <div className="flex items-center bg-[#0E1628] border border-[#1E2D4A] rounded-2xl shadow-[0_0_0_1px_rgba(0,196,202,0)] focus-within:border-[#00C4CA]/60 focus-within:shadow-[0_0_0_4px_rgba(0,196,202,0.12)] transition-all duration-300 overflow-hidden">
            <div className="pl-5 flex items-center shrink-0">
              <Globe className="w-6 h-6 text-[#00C4CA]" />
            </div>
            <input
              ref={inputRef}
              type="text"
              placeholder="yourbrand"
              className="flex-1 bg-transparent text-white text-xl md:text-2xl font-bold placeholder:text-[#3A4A6B] px-4 py-5 focus:outline-none"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
            />
            <div className="pr-2 shrink-0">
              <button
                type="submit"
                disabled={!domain.trim()}
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-extrabold text-black text-base transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,196,202,0.35)] active:translate-y-0"
                style={{ background: "linear-gradient(135deg, #00C4CA, #00E5EA)" }}
              >
                <Search className="w-5 h-5" />
                <span className="hidden sm:inline">Check</span>
              </button>
            </div>
          </div>

          {/* Popular TLD pills below input */}
          <div className="flex flex-wrap items-center gap-2 mt-3 px-1">
            <span className="text-[#3A4A6B] text-xs font-bold uppercase tracking-wider">Popular:</span>
            {POPULAR.map(({ tld, price }) => (
              <button
                key={tld}
                type="button"
                onClick={() => {
                  setDomain((prev) => {
                    const base = getBaseDomain(prev) || prev;
                    return base + tld;
                  });
                  inputRef.current?.focus();
                }}
                className="px-3 py-1 rounded-lg bg-[#0E1628] border border-[#1E2D4A] hover:border-[#00C4CA]/50 hover:text-[#00C4CA] text-[#94A3B8] text-xs font-bold transition-all"
              >
                {tld} <span className="opacity-60">{price}</span>
              </button>
            ))}
          </div>
        </motion.form>

        {/* Results Panel */}
        <AnimatePresence>
          {hasSearched && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl overflow-hidden border border-[#1E2D4A] bg-[#0E1628]"
            >
              {/* Results Header */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#1E2D4A] bg-[#0A1120]">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-[#94A3B8] font-medium">
                    Results for{" "}
                    <span className="text-white font-bold">{baseDomainName}</span>
                  </span>
                  {checkedCount > 0 && checkedCount < TLDS.length && (
                    <span className="text-xs text-[#00C4CA] font-bold animate-pulse">
                      Scanning...
                    </span>
                  )}
                </div>
                {checkedCount === TLDS.length && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-sm font-bold text-green-400">
                      {availableCount} available
                    </span>
                  </motion.div>
                )}
              </div>

              {/* Result Rows */}
              <div className="divide-y divide-[#1A2540]">
                {TLDS.map((tld, idx) => {
                  const res = results[tld];
                  const fullDomain = `${baseDomainName}${tld}`;
                  const isLoading = !res || res.loading;
                  const isAvailable = res?.available === true;
                  const isTaken = res?.available === false;
                  const isUnknown = res && !res.loading && res.available === null;

                  if (isLoading) {
                    return (
                      <div key={tld} className="flex items-center gap-4 px-5 py-4">
                        <div className="w-2 h-2 rounded-full bg-[#1E2D4A] animate-pulse shrink-0" />
                        <div className="flex-1 h-4 rounded-lg bg-[#1E2D4A] animate-pulse" />
                        <div className="w-20 h-4 rounded-lg bg-[#1E2D4A] animate-pulse" />
                        <div className="w-24 h-8 rounded-lg bg-[#1E2D4A] animate-pulse" />
                      </div>
                    );
                  }

                  return (
                    <motion.div
                      key={tld}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.04 }}
                      className={`group flex items-center gap-4 px-5 py-3.5 transition-colors ${
                        isAvailable
                          ? "hover:bg-[#00C4CA]/5"
                          : isTaken
                          ? "opacity-50 hover:opacity-70"
                          : "opacity-60"
                      }`}
                    >
                      {/* Status dot */}
                      <div className="shrink-0">
                        {isAvailable && (
                          <span className="relative flex w-2.5 h-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                            <span className="relative inline-flex rounded-full w-2.5 h-2.5 bg-green-400" />
                          </span>
                        )}
                        {isTaken && <span className="w-2.5 h-2.5 rounded-full bg-red-500/70 inline-block" />}
                        {isUnknown && <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70 inline-block" />}
                      </div>

                      {/* Domain name */}
                      <div className="flex-1 min-w-0">
                        <span
                          className={`font-bold text-base truncate ${
                            isAvailable ? "text-white" : isTaken ? "text-[#4A5A7A] line-through" : "text-[#94A3B8]"
                          }`}
                        >
                          <span className="text-[#94A3B8] font-medium">{baseDomainName}</span>
                          <span className={isAvailable ? "text-[#00C4CA]" : ""}>{tld}</span>
                        </span>
                      </div>

                      {/* Status badge */}
                      <div className="shrink-0">
                        {isAvailable && (
                          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-green-400 bg-green-400/10 px-2.5 py-1 rounded-full">
                            <CheckCircle2 className="w-3 h-3" /> Available
                          </span>
                        )}
                        {isTaken && (
                          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-red-400 bg-red-400/10 px-2.5 py-1 rounded-full">
                            <XCircle className="w-3 h-3" /> Taken
                          </span>
                        )}
                        {isUnknown && (
                          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-yellow-400 bg-yellow-400/10 px-2.5 py-1 rounded-full">
                            <AlertCircle className="w-3 h-3" /> Unknown
                          </span>
                        )}
                      </div>

                      {/* Price */}
                      {isAvailable && (
                        <div className="shrink-0 text-right hidden md:block">
                          <span className="text-white font-extrabold">${TLD_PRICES[tld]}</span>
                          <span className="text-[#4A5A7A] text-xs">/yr</span>
                        </div>
                      )}

                      {/* Action */}
                      <div className="shrink-0 min-w-[110px] text-right">
                        {isAvailable && (
                          <a
                            href={`https://ajhoster.com/clientarea/cart.php?a=add&domain=register&query=${encodeURIComponent(fullDomain)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-extrabold text-black transition-all hover:shadow-[0_4px_14px_rgba(0,196,202,0.4)] hover:-translate-y-0.5 active:translate-y-0"
                            style={{ background: "linear-gradient(135deg, #00C4CA, #00E5EA)" }}
                          >
                            Register <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {isTaken && (
                          <a
                            href={`https://whois.domaintools.com/${encodeURIComponent(fullDomain)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold text-[#4A5A7A] border border-[#1E2D4A] hover:border-[#3A4A6B] hover:text-[#94A3B8] transition-all"
                          >
                            WHOIS
                          </a>
                        )}
                        {isUnknown && (
                          <button
                            onClick={() => handleSearch()}
                            className="inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold text-yellow-400/70 border border-yellow-500/20 hover:border-yellow-500/40 transition-all"
                          >
                            Retry
                          </button>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Footer */}
              {checkedCount === TLDS.length && availableCount > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="px-5 py-3.5 bg-[#0A1120] border-t border-[#1E2D4A] flex items-center justify-between"
                >
                  <p className="text-xs text-[#4A5A7A] font-medium">
                    All registrations include free DNS management & WHOIS privacy
                  </p>
                  <a
                    href="https://ajhoster.com/clientarea/index.php?rp=/store/domains"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-[#00C4CA] font-bold hover:underline"
                  >
                    Browse all TLDs →
                  </a>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Trust badges */}
        {!hasSearched && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center items-center gap-6 mt-10 text-[#3A4A6B] text-xs font-bold"
          >
            {["Free WHOIS Privacy", "Instant Activation", "Free DNS Management", "Auto-Renewal"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[#00C4CA]" />
                {t}
              </span>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
