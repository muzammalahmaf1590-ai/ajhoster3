import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, ChevronDown, Server, HardDrive, LayoutTemplate, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useContent } from "@/contexts/ContentContext";

const hostingLinks = [
  { name: "Shared Hosting",    icon: Server,         desc: "Perfect for beginners and small sites",  href: "/hosting/shared"    },
  { name: "VPS Hosting",       icon: HardDrive,      desc: "Dedicated power and full root access",   href: "/hosting/vps"       },
  { name: "WordPress Hosting", icon: LayoutTemplate, desc: "Optimized for peak WP performance",      href: "/hosting/wordpress" },
  { name: "Reseller Hosting",  icon: Users,          desc: "Start your own hosting business",        href: "/hosting/reseller"  },
];

const NAV_BG    = "linear-gradient(90deg,#030712 0%,#070D1A 50%,#030712 100%)";
const NAV_BG_SC = "linear-gradient(90deg,#030712 0%,#070D1A 50%,#030712 100%)";

export function Navbar() {
  const { content } = useContent();
  const nav = content.navbar;
  const [isScrolled, setIsScrolled]        = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "top-0 shadow-lg py-3" : "top-9 md:top-10 py-4"
      )}
      style={{
        background: isScrolled ? NAV_BG_SC : NAV_BG,
        borderBottom: "1px solid rgba(56,177,237,0.12)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo — white filter */}
          <Link href="/" className="flex items-center">
            <img
              src={import.meta.env.BASE_URL + "aj-logo.png"}
              alt="Ajhoster"
              className="h-9 w-auto"
              style={{ filter: "brightness(0) invert(1)" }}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-semibold">
            <Link href="/"
              className="px-4 py-2 rounded-lg text-white/90 hover:text-white hover:bg-white/15 transition-colors">
              Home
            </Link>

            {/* Hosting Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setActiveDropdown("hosting")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-4 py-2 rounded-lg text-white/90 hover:text-white hover:bg-white/15 transition-colors">
                Hosting <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
              <AnimatePresence>
                {activeDropdown === "hosting" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[560px]"
                  >
                    <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 grid grid-cols-2 gap-2">
                      {hostingLinks.map((link) => (
                        <Link
                          key={link.name}
                          href={link.href}
                          className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors group/link"
                        >
                          <div className="w-10 h-10 rounded-lg bg-[#38b1ed]/10 flex items-center justify-center text-[#38b1ed] group-hover/link:bg-[#38b1ed] group-hover/link:text-white transition-colors shrink-0">
                            <link.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-gray-900 font-bold mb-0.5 group-hover/link:text-[#38b1ed] transition-colors text-sm">{link.name}</div>
                            <div className="text-xs text-gray-500">{link.desc}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/domains"
              className="px-4 py-2 rounded-lg text-white/90 hover:text-white hover:bg-white/15 transition-colors">
              Domains
            </Link>
            <Link href="/about"
              className="px-4 py-2 rounded-lg text-white/90 hover:text-white hover:bg-white/15 transition-colors">
              About
            </Link>
            <Link href="/contact"
              className="px-4 py-2 rounded-lg text-white/90 hover:text-white hover:bg-white/15 transition-colors">
              Contact
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a href={nav.loginLink}
              className="text-sm font-bold text-white/90 hover:text-white transition-colors">
              {nav.loginText}
            </a>
            <a
              href={nav.ctaLink}
              className="px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              style={{ background: "linear-gradient(135deg,#38b1ed,#4dbef0)", color: "#fff" }}
            >
              {nav.ctaText}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-white hover:text-white/80 transition-colors"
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
            className="lg:hidden overflow-hidden"
            style={{
              background: "linear-gradient(90deg,#030712 0%,#070D1A 50%,#030712 100%)",
              borderTop: "1px solid rgba(56,177,237,0.12)",
            }}
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}
                className="font-bold text-white py-2 border-b border-white/15">
                Home
              </Link>
              <div className="py-2 border-b border-white/15">
                <div className="text-white/60 mb-3 text-xs uppercase tracking-widest font-bold">Hosting</div>
                <div className="flex flex-col gap-3 pl-2">
                  {hostingLinks.map(l => (
                    <Link key={l.name} href={l.href} onClick={() => setMobileMenuOpen(false)}
                      className="text-sm text-white/80 hover:text-white transition-colors">
                      {l.name}
                    </Link>
                  ))}
                </div>
              </div>
              <Link href="/domains" onClick={() => setMobileMenuOpen(false)}
                className="font-bold text-white py-2 border-b border-white/15">Domains</Link>
              <Link href="/about" onClick={() => setMobileMenuOpen(false)}
                className="font-bold text-white py-2 border-b border-white/15">About</Link>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}
                className="font-bold text-white py-2 border-b border-white/15">Contact</Link>
              <div className="pt-4 flex flex-col gap-3">
                <a href={nav.loginLink}
                  className="w-full py-3 text-center rounded-xl border border-white/30 font-bold text-white hover:bg-white/10 transition-colors">
                  {nav.loginText}
                </a>
                <a href={nav.ctaLink}
                  className="w-full py-3 text-center rounded-xl font-bold transition-opacity hover:opacity-90"
                  style={{ background: "linear-gradient(135deg,#38b1ed,#4dbef0)", color: "#fff" }}>
                  {nav.ctaText}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
