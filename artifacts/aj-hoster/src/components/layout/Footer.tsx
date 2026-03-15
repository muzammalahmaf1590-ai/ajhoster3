import { Facebook, Twitter, Instagram, Linkedin, Github } from "lucide-react";
import { Link } from "wouter";
import { useContent } from "@/contexts/ContentContext";

function isExternal(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}

export function Footer() {
  const { content } = useContent();
  const f = content.footer;
  const columns = f.columns ?? [];

  return (
    <footer className="bg-[#080E1B] pt-20 pb-10 border-t border-[#00C2C8]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 ${columns.length === 1 ? "lg:grid-cols-3" : columns.length === 2 ? "lg:grid-cols-4" : "lg:grid-cols-5"}`}>

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center mb-6">
              <img src={import.meta.env.BASE_URL + "logo.png"} alt="Ajhoster" className="h-10 w-auto" />
            </Link>
            <p className="text-[#94A3B8] mb-8 max-w-md leading-relaxed font-medium">
              {f.tagline}
            </p>
            <div className="flex gap-4">
              <a href={f.twitterLink} className="w-10 h-10 rounded-xl bg-[#0D1526] border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-[#00C2C8] hover:border-[#00C2C8]/50 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href={f.facebookLink} className="w-10 h-10 rounded-xl bg-[#0D1526] border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-[#00C2C8] hover:border-[#00C2C8]/50 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={f.instagramLink} className="w-10 h-10 rounded-xl bg-[#0D1526] border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-[#00C2C8] hover:border-[#00C2C8]/50 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={f.linkedinLink} className="w-10 h-10 rounded-xl bg-[#0D1526] border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-[#00C2C8] hover:border-[#00C2C8]/50 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href={f.githubLink} className="w-10 h-10 rounded-xl bg-[#0D1526] border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-[#00C2C8] hover:border-[#00C2C8]/50 transition-colors">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Dynamic columns */}
          {columns.map((col, ci) => (
            <div key={ci}>
              <h4 className="text-white font-bold mb-6 font-display text-lg">{col.title}</h4>
              <ul className="space-y-4">
                {(col.links ?? []).map((link, li) => (
                  <li key={li}>
                    {isExternal(link.href) ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-[#94A3B8] hover:text-[#00C2C8] font-medium transition-colors">
                        {link.text}
                      </a>
                    ) : (
                      <Link href={link.href} className="text-[#94A3B8] hover:text-[#00C2C8] font-medium transition-colors">
                        {link.text}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#111827] pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <span className="text-white font-bold whitespace-nowrap">Stay updated</span>
            <div className="flex w-full md:w-64">
              <input type="email" placeholder="Email address" className="w-full bg-[#0D1526] border border-white/10 rounded-l-lg px-4 py-2 text-white focus:outline-none focus:border-[#00C2C8] text-sm" />
              <button className="gradient-teal text-black font-bold px-4 py-2 rounded-r-lg hover:opacity-90 text-sm">
                Subscribe
              </button>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-[#94A3B8] font-medium">
            <span>© {new Date().getFullYear()} {f.copyright}</span>
            <Link href="/privacy" className="hover:text-[#00C2C8] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#00C2C8] transition-colors">Terms of Service</Link>
            <Link href="/refund" className="hover:text-[#00C2C8] transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
