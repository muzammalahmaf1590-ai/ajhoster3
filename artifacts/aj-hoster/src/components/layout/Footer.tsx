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
    <footer className="bg-white pt-20 pb-10 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 ${columns.length === 1 ? "lg:grid-cols-3" : columns.length === 2 ? "lg:grid-cols-4" : "lg:grid-cols-5"}`}>

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center mb-6">
              <img
                src={import.meta.env.BASE_URL + "logo.png"}
                alt="Ajhoster"
                className="h-10 w-auto"
                style={{ filter: "brightness(0)" }}
              />
            </Link>
            <p className="text-gray-500 mb-8 max-w-md leading-relaxed font-medium">
              {f.tagline}
            </p>
            <div className="flex gap-3">
              {[
                { href: f.twitterLink,   Icon: Twitter   },
                { href: f.facebookLink,  Icon: Facebook  },
                { href: f.instagramLink, Icon: Instagram },
                { href: f.linkedinLink,  Icon: Linkedin  },
                { href: f.githubLink,    Icon: Github    },
              ].map(({ href, Icon }) => (
                <a
                  key={href}
                  href={href}
                  className="w-10 h-10 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-[#00C2C8] hover:border-[#00C2C8]/40 hover:bg-[#00C2C8]/6 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Dynamic columns */}
          {columns.map((col, ci) => (
            <div key={ci}>
              <h4 className="text-gray-900 font-bold mb-6 font-display text-base tracking-tight">{col.title}</h4>
              <ul className="space-y-3.5">
                {(col.links ?? []).map((link, li) => (
                  <li key={li}>
                    {isExternal(link.href) ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-[#00C2C8] font-medium transition-colors text-sm"
                      >
                        {link.text}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-gray-500 hover:text-[#00C2C8] font-medium transition-colors text-sm"
                      >
                        {link.text}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <span className="text-gray-800 font-bold whitespace-nowrap text-sm">Stay updated</span>
            <div className="flex w-full md:w-64">
              <input
                type="email"
                placeholder="Email address"
                className="w-full bg-gray-50 border border-gray-300 rounded-l-lg px-4 py-2 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#00C2C8] text-sm transition-colors"
              />
              <button
                className="text-black font-bold px-4 py-2 rounded-r-lg hover:opacity-90 text-sm transition-opacity"
                style={{ background: "linear-gradient(135deg,#00C2C8,#00D9E0)" }}
              >
                Subscribe
              </button>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-5 text-sm text-gray-400 font-medium">
            <span className="text-gray-500">© {new Date().getFullYear()} {f.copyright}</span>
            <Link href="/privacy"  className="hover:text-[#00C2C8] transition-colors">Privacy Policy</Link>
            <Link href="/terms"    className="hover:text-[#00C2C8] transition-colors">Terms of Service</Link>
            <Link href="/refund"   className="hover:text-[#00C2C8] transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
