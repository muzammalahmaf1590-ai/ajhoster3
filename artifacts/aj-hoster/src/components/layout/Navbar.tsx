import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, ChevronDown, Server, HardDrive, LayoutTemplate, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useContent } from "@/contexts/ContentContext";
import { CurrencySelector } from "@/components/ui/CurrencySelector";

const hostingLinks = [
  { name: "Shared Hosting", icon: Server, desc: "Perfect for beginners and small sites", href: "/hosting/shared" },
  { name: "VPS Hosting", icon: HardDrive, desc: "Dedicated power and full root access", href: "/hosting/vps" },
  { name: "WordPress Hosting", icon: LayoutTemplate, desc: "Optimized for peak WP performance", href: "/hosting/wordpress" },
  { name: "Reseller Hosting", icon: Users, desc: "Start your own hosting business", href: "/hosting/reseller" },
];

export function Navbar() {
  const { content } = useContent();
  const nav = content.navbar;
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 md:top-10 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled
          ? "md:top-0 bg-[#080E1B]/80 backdrop-blur-xl border-[#00C2C8]/20 shadow-lg shadow-black/40 py-3"
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <img
              src={import.meta.env.BASE_URL + "logo.png"}
              alt="Ajhoster"
              className="h-9 w-auto"
              style={{ filter: "brightness(0) invert(1)" }}
            />
          </Link>

          {/* Desktop Navigation — order: Home, Hosting, Domains, About, Contact */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-semibold">
            <Link href="/" className="px-4 py-2 rounded-lg text-foreground hover:bg-[#00C2C8]/10 hover:text-[#00C2C8] transition-colors">
              Home
            </Link>

            {/* Hosting Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setActiveDropdown("hosting")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-4 py-2 rounded-lg text-muted-foreground hover:text-white hover:bg-[#00C4CA]/10 transition-colors">
                Hosting <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
              <AnimatePresence>
                {activeDropdown === "hosting" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[560px]"
                  >
                    <div className="bg-glass rounded-2xl shadow-2xl p-4 grid grid-cols-2 gap-2 border-[#00C4CA]/20">
                      {hostingLinks.map((link) => (
                        <Link
                          key={link.name}
                          href={link.href}
                          className="flex items-start gap-4 p-3 rounded-xl hover:bg-[#00C4CA]/10 transition-colors group/link"
                        >
                          <div className="w-10 h-10 rounded-lg bg-[#00C4CA]/10 flex items-center justify-center text-[#00C4CA] group-hover/link:bg-[#00C4CA] group-hover/link:text-white transition-colors">
                            <link.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-white font-bold mb-0.5 group-hover/link:text-[#00C4CA] transition-colors">{link.name}</div>
                            <div className="text-xs text-muted-foreground">{link.desc}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Domains — direct link */}
            <Link href="/domains" className="px-4 py-2 rounded-lg text-muted-foreground hover:text-white hover:bg-[#00C4CA]/10 transition-colors">
              Domains
            </Link>

            <Link href="/about" className="px-4 py-2 rounded-lg text-muted-foreground hover:text-white hover:bg-[#00C4CA]/10 transition-colors">
              About
            </Link>
            <Link href="/contact" className="px-4 py-2 rounded-lg text-muted-foreground hover:text-white hover:bg-[#00C4CA]/10 transition-colors">
              Contact
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <CurrencySelector />
            <a href={nav.loginLink} className="text-sm font-bold text-white hover:text-[#00C4CA] transition-colors">
              {nav.loginText}
            </a>
            <a
              href={nav.ctaLink}
              className="px-5 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-[#00C4CA] to-[#0FECF3] text-black hover:opacity-90 transition-all duration-200 glow-teal hover:-translate-y-0.5"
            >
              {nav.ctaText}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-muted-foreground hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#070B14] border-b border-[#00C4CA]/20 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="font-bold text-white py-2 border-b border-white/5">Home</Link>
              <div className="py-2 border-b border-white/5">
                <div className="text-[#00C4CA] mb-3 text-xs uppercase tracking-widest font-bold">Hosting</div>
                <div className="flex flex-col gap-3 pl-2">
                  {hostingLinks.map(l => (
                    <Link key={l.name} href={l.href} onClick={() => setMobileMenuOpen(false)} className="text-sm text-foreground/80 hover:text-[#00C4CA]">{l.name}</Link>
                  ))}
                </div>
              </div>
              <Link href="/domains" onClick={() => setMobileMenuOpen(false)} className="font-bold text-white py-2 border-b border-white/5">Domains</Link>
              <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="font-bold text-white py-2 border-b border-white/5">About</Link>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="font-bold text-white py-2 border-b border-white/5">Contact</Link>
              <div className="pt-4 flex flex-col gap-3">
                <a href={nav.loginLink} className="w-full py-3 text-center rounded-xl border border-[#00C4CA]/30 font-bold text-white hover:bg-white/5">{nav.loginText}</a>
                <a href={nav.ctaLink} className="w-full py-3 text-center rounded-xl gradient-teal text-black font-bold glow-teal">{nav.ctaText}</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
