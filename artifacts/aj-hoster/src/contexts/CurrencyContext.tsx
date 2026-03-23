import { createContext, useContext, useState, useEffect, useCallback } from "react";

export interface Currency {
  code: string;
  symbol: string;
  name: string;
  flag: string;
}

export const SUPPORTED_CURRENCIES: Currency[] = [
  { code: "PKR", symbol: "₨", name: "Pakistani Rupee", flag: "🇵🇰" },
  { code: "USD", symbol: "$", name: "US Dollar", flag: "🇺🇸" },
  { code: "EUR", symbol: "€", name: "Euro", flag: "🇪🇺" },
  { code: "GBP", symbol: "£", name: "British Pound", flag: "🇬🇧" },
  { code: "AED", symbol: "AED", name: "UAE Dirham", flag: "🇦🇪" },
  { code: "SAR", symbol: "SAR", name: "Saudi Riyal", flag: "🇸🇦" },
  { code: "CAD", symbol: "CA$", name: "Canadian Dollar", flag: "🇨🇦" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar", flag: "🇦🇺" },
  { code: "INR", symbol: "₹", name: "Indian Rupee", flag: "🇮🇳" },
  { code: "BDT", symbol: "৳", name: "Bangladeshi Taka", flag: "🇧🇩" },
  { code: "TRY", symbol: "₺", name: "Turkish Lira", flag: "🇹🇷" },
  { code: "MYR", symbol: "RM", name: "Malaysian Ringgit", flag: "🇲🇾" },
];

const COUNTRY_CURRENCY: Record<string, string> = {
  PK: "PKR", US: "USD", GB: "GBP", DE: "EUR", FR: "EUR", IT: "EUR",
  ES: "EUR", NL: "EUR", BE: "EUR", AT: "EUR", PT: "EUR", FI: "EUR",
  IE: "EUR", GR: "EUR", AE: "AED", SA: "SAR", KW: "SAR", BH: "SAR",
  QA: "SAR", OM: "AED", CA: "CAD", AU: "AUD", IN: "INR", BD: "BDT",
  TR: "TRY", MY: "MYR",
};

interface CurrencyContextValue {
  currency: Currency;
  rates: Record<string, number>;
  loading: boolean;
  setCurrency: (code: string) => void;
  formatPrice: (pkrAmount: number, opts?: { compact?: boolean }) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>(SUPPORTED_CURRENCIES[0]);
  const [rates, setRates] = useState<Record<string, number>>({ PKR: 1 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function init() {
      try {
        const [ratesRes, geoRes] = await Promise.all([
          // exchangerate-api v4 is free, no key required, and includes PKR
          fetch("https://api.exchangerate-api.com/v4/latest/USD"),
          fetch("https://ipapi.co/json/"),
        ]);
        const ratesData = await ratesRes.json();
        const geoData = await geoRes.json();

        // ratesData.rates: 1 USD = X of each currency (includes PKR ~278)
        // Compute PKR-relative rates so 1 PKR = pkrRelative[code] of target
        if (ratesData.rates && ratesData.rates.PKR) {
          const usdToPkr: number = ratesData.rates.PKR;
          const pkrRelative: Record<string, number> = { PKR: 1 };
          for (const [code, usdRate] of Object.entries(ratesData.rates as Record<string, number>)) {
            // (1 USD = usdRate target) and (1 USD = usdToPkr PKR)
            // → 1 PKR = usdRate/usdToPkr target
            pkrRelative[code] = usdRate / usdToPkr;
          }
          setRates(pkrRelative);
        }

        const countryCode: string = geoData.country_code ?? "PK";
        const detectedCode = COUNTRY_CURRENCY[countryCode] ?? "PKR";
        const found = SUPPORTED_CURRENCIES.find(c => c.code === detectedCode);
        if (found) setCurrencyState(found);
      } catch {
        // Stay on PKR if APIs fail
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  const setCurrency = useCallback((code: string) => {
    const found = SUPPORTED_CURRENCIES.find(c => c.code === code);
    if (found) setCurrencyState(found);
  }, []);

  const formatPrice = useCallback((pkrAmount: number, opts?: { compact?: boolean }): string => {
    const rate = rates[currency.code] ?? 1;
    const converted = pkrAmount * rate;
    const { symbol, code } = currency;

    let formatted: string;
    if (code === "PKR") {
      formatted = Math.round(converted).toLocaleString("en-PK");
    } else if (converted >= 1000) {
      if (opts?.compact) {
        formatted = (converted / 1000).toFixed(1) + "k";
      } else {
        formatted = Math.round(converted).toLocaleString();
      }
    } else if (converted < 10) {
      formatted = converted.toFixed(2);
    } else {
      formatted = converted.toFixed(0);
    }

    const symColonless = ["AED", "SAR", "CA$", "A$", "RM"].includes(symbol);
    if (symColonless) return `${symbol} ${formatted}`;
    return `${symbol}${formatted}`;
  }, [currency, rates]);

  return (
    <CurrencyContext.Provider value={{ currency, rates, loading, setCurrency, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within CurrencyProvider");
  return ctx;
}
