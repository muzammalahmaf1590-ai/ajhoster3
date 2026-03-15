import { useState, useEffect } from "react";
import { useContent } from "@/contexts/ContentContext";
import { defaultContent, type HostingPlan, type TestimonialItem, type FooterColumn, type TLDItem } from "@/lib/defaultContent";
import {
  LayoutDashboard, Megaphone, Globe, Server, MessageSquareQuote,
  Rows3, LogOut, ChevronRight, Save, Plus, Trash2, Eye, EyeOff,
  Lock, Settings, Phone, FileText, Home, CheckCircle, LayoutTemplate,
  HardDrive, Users, Link2
} from "lucide-react";

type Section =
  | "overview" | "topbar" | "navbar" | "hero"
  | "hosting-plans" | "cta" | "testimonials"
  | "footer" | "contact" | "pages" | "settings"
  | "domains"
  | "shared-hosting" | "vps-hosting" | "wordpress-hosting" | "reseller-hosting";

const nav: { id: Section; label: string; icon: React.ElementType; group?: string }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "topbar", label: "Top Bar", icon: Megaphone, group: "Home Page" },
  { id: "navbar", label: "Navbar", icon: Rows3, group: "Home Page" },
  { id: "hero", label: "Hero Section", icon: Home, group: "Home Page" },
  { id: "hosting-plans", label: "Home Plans", icon: Server, group: "Home Page" },
  { id: "cta", label: "CTA Section", icon: Globe, group: "Home Page" },
  { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote, group: "Home Page" },
  { id: "footer", label: "Footer", icon: FileText, group: "Home Page" },
  { id: "contact", label: "Contact Info", icon: Phone, group: "Home Page" },
  { id: "domains", label: "Domains Page", icon: Link2, group: "Pages" },
  { id: "shared-hosting", label: "Shared Hosting", icon: Server, group: "Pages" },
  { id: "vps-hosting", label: "VPS Hosting", icon: HardDrive, group: "Pages" },
  { id: "wordpress-hosting", label: "WordPress Hosting", icon: LayoutTemplate, group: "Pages" },
  { id: "reseller-hosting", label: "Reseller Hosting", icon: Users, group: "Pages" },
  { id: "pages", label: "Page Meta", icon: FileText, group: "Pages" },
  { id: "settings", label: "Settings", icon: Settings },
];

function Field({ label, value, onChange, textarea = false, type = "text", hint }: {
  label: string; value: string; onChange: (v: string) => void;
  textarea?: boolean; type?: string; hint?: string;
}) {
  const cls = "w-full bg-[#0D1526] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-[#475569] focus:outline-none focus:border-[#38b1ed]/60 transition-colors";
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-bold text-[#94A3B8] uppercase tracking-wide">{label}</label>
      {textarea
        ? <textarea value={value} onChange={e => onChange(e.target.value)} rows={3} className={cls + " resize-y"} />
        : <input type={type} value={value} onChange={e => onChange(e.target.value)} className={cls} />}
      {hint && <p className="text-[10px] text-[#475569]">{hint}</p>}
    </div>
  );
}

function SaveBar({ onSave, saving, saved }: { onSave: () => void; saving: boolean; saved: boolean }) {
  return (
    <div className="flex items-center gap-3 pt-4">
      <button onClick={onSave} disabled={saving} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#38b1ed] text-black font-bold text-sm hover:bg-[#00D0D6] transition-colors disabled:opacity-60">
        <Save className="w-4 h-4" />
        {saving ? "Saving…" : "Save Changes"}
      </button>
      {saved && (
        <span className="flex items-center gap-1.5 text-green-400 text-sm font-medium">
          <CheckCircle className="w-4 h-4" /> Saved successfully
        </span>
      )}
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#0D1526] border border-white/8 rounded-2xl p-6 space-y-5">
      <h3 className="text-white font-bold text-base">{title}</h3>
      {children}
    </div>
  );
}

function SectionHeader({ title, desc }: { title: string; desc: string }) {
  return (
    <div>
      <h2 className="text-xl font-display font-black text-white mb-1">{title}</h2>
      <p className="text-[#64748B] text-sm">{desc}</p>
    </div>
  );
}

function PlanEditor({ plans, onChange, accentColor = "#38b1ed" }: {
  plans: HostingPlan[];
  onChange: (plans: HostingPlan[]) => void;
  accentColor?: string;
}) {
  const updatePlan = (i: number, key: keyof HostingPlan, value: unknown) => {
    const next = [...plans];
    next[i] = { ...next[i], [key]: value } as HostingPlan;
    onChange(next);
  };
  return (
    <>
      {plans.map((plan, i) => (
        <Card key={i} title={`Plan ${i + 1}: ${plan.name}`}>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Plan Name" value={plan.name} onChange={v => updatePlan(i, "name", v)} />
            <Field label="Tagline" value={plan.tagline} onChange={v => updatePlan(i, "tagline", v)} />
            <Field label="Monthly Price (USD)" value={plan.priceMonthly !== null ? String(plan.priceMonthly) : ""} onChange={v => updatePlan(i, "priceMonthly", v === "" ? null : parseFloat(v) || null)} type="number" hint="Leave blank for Custom pricing" />
            <Field label="Annual Price (USD/mo)" value={plan.priceAnnual !== null ? String(plan.priceAnnual) : ""} onChange={v => updatePlan(i, "priceAnnual", v === "" ? null : parseFloat(v) || null)} type="number" hint="Price per month when billed yearly" />
            <Field label="CTA Button Text" value={plan.cta} onChange={v => updatePlan(i, "cta", v)} />
            <Field label="Buy/Get Started Link (URL)" value={plan.link} onChange={v => updatePlan(i, "link", v)} />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#94A3B8] uppercase tracking-wide">Features</label>
            {plan.features.map((feat, fi) => (
              <div key={fi} className="flex gap-2">
                <input value={feat} onChange={e => { const next = [...plan.features]; next[fi] = e.target.value; updatePlan(i, "features", next); }}
                  className="flex-1 bg-[#060A14] border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-[#38b1ed]/60" />
                <button onClick={() => updatePlan(i, "features", plan.features.filter((_, j) => j !== fi))} className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
            <button onClick={() => updatePlan(i, "features", [...plan.features, "New feature"])} className="flex items-center gap-1.5 text-[#38b1ed] text-xs font-medium hover:underline mt-1">
              <Plus className="w-3.5 h-3.5" /> Add Feature
            </button>
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" id={`hl-${i}`} checked={plan.highlight} onChange={e => updatePlan(i, "highlight", e.target.checked)} className="w-4 h-4 accent-[#38b1ed]" />
            <label htmlFor={`hl-${i}`} className="text-sm text-[#94A3B8] font-medium">Mark as "Most Popular"</label>
          </div>
        </Card>
      ))}
    </>
  );
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [section, setSection] = useState<Section>("overview");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const { content, saveSection } = useContent();

  const [topbar, setTopbar] = useState(content.topbar);
  const [navbar, setNavbar] = useState(content.navbar);
  const [hero, setHero] = useState(content.hero);
  const [hostingPlans, setHostingPlans] = useState(content.hostingPlans);
  const [cta, setCta] = useState(content.cta);
  const [testimonials, setTestimonials] = useState(content.testimonials);
  const [footer, setFooter] = useState(content.footer);
  const [contact, setContact] = useState(content.contact);
  const [pages, setPages] = useState(content.pages);
  const [domains, setDomains] = useState(content.domains);
  const [sharedHosting, setSharedHosting] = useState(content.sharedHosting);
  const [vpsHosting, setVpsHosting] = useState(content.vpsHosting);
  const [wordpressHosting, setWordpressHosting] = useState(content.wordpressHosting);
  const [resellerHosting, setResellerHosting] = useState(content.resellerHosting);
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [pwMsg, setPwMsg] = useState("");

  useEffect(() => {
    setTopbar(content.topbar);
    setNavbar(content.navbar);
    setHero(content.hero);
    setHostingPlans(content.hostingPlans);
    setCta(content.cta);
    setTestimonials(content.testimonials);
    setFooter(content.footer);
    setContact(content.contact);
    setPages(content.pages);
    setDomains(content.domains);
    setSharedHosting(content.sharedHosting);
    setVpsHosting(content.vpsHosting);
    setWordpressHosting(content.wordpressHosting);
    setResellerHosting(content.resellerHosting);
  }, [content]);

  const handleLogin = () => {
    if (pw === content.adminPassword) { setAuthed(true); setLoginError(""); }
    else setLoginError("Incorrect password. Please try again.");
  };

  const doSave = async (key: string, value: unknown) => {
    setSaving(true); setSaved(false);
    await saveSection(key as keyof typeof defaultContent, value);
    setSaving(false); setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  function updateTestimonial(i: number, key: keyof TestimonialItem, value: string) {
    const next = [...testimonials.items];
    next[i] = { ...next[i], [key]: value };
    setTestimonials(p => ({ ...p, items: next }));
  }

  function updateHostingPlan(i: number, key: keyof HostingPlan, value: unknown) {
    const next = [...hostingPlans.plans];
    next[i] = { ...next[i], [key]: value } as HostingPlan;
    setHostingPlans(p => ({ ...p, plans: next }));
  }

  /* Footer columns helpers */
  function updateColumn(ci: number, key: keyof FooterColumn, value: unknown) {
    const next = [...(footer.columns ?? [])];
    next[ci] = { ...next[ci], [key]: value } as FooterColumn;
    setFooter(p => ({ ...p, columns: next }));
  }
  function updateColumnLink(ci: number, li: number, key: "text" | "href", value: string) {
    const cols = [...(footer.columns ?? [])];
    const links = [...cols[ci].links];
    links[li] = { ...links[li], [key]: value };
    cols[ci] = { ...cols[ci], links };
    setFooter(p => ({ ...p, columns: cols }));
  }
  function addColumnLink(ci: number) {
    const cols = [...(footer.columns ?? [])];
    cols[ci] = { ...cols[ci], links: [...cols[ci].links, { text: "New Link", href: "#" }] };
    setFooter(p => ({ ...p, columns: cols }));
  }
  function removeColumnLink(ci: number, li: number) {
    const cols = [...(footer.columns ?? [])];
    cols[ci] = { ...cols[ci], links: cols[ci].links.filter((_, j) => j !== li) };
    setFooter(p => ({ ...p, columns: cols }));
  }
  function addColumn() {
    setFooter(p => ({ ...p, columns: [...(p.columns ?? []), { title: "New Column", links: [] }] }));
  }
  function removeColumn(ci: number) {
    setFooter(p => ({ ...p, columns: (p.columns ?? []).filter((_, j) => j !== ci) }));
  }

  /* TLD helpers */
  function updateTLD(i: number, key: keyof TLDItem, value: string) {
    const next = [...domains.tlds];
    const numericKeys: (keyof TLDItem)[] = ["register", "renew", "transfer"];
    next[i] = { ...next[i], [key]: numericKeys.includes(key) ? (parseFloat(value) || 0) : value };
    setDomains(p => ({ ...p, tlds: next }));
  }

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#050810] flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-[#38b1ed]/15 border border-[#38b1ed]/30 flex items-center justify-center mx-auto mb-4">
              <Lock className="w-7 h-7 text-[#38b1ed]" />
            </div>
            <h1 className="text-2xl font-display font-black text-white mb-1">Admin Dashboard</h1>
            <p className="text-[#64748B] text-sm">Enter your password to continue</p>
          </div>
          <div className="bg-[#0D1526] border border-white/8 rounded-2xl p-6 space-y-4">
            <div className="relative">
              <input type={showPw ? "text" : "password"} placeholder="Admin password" value={pw}
                onChange={e => setPw(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()}
                className="w-full bg-[#060A14] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#38b1ed]/60 pr-10" />
              <button onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#475569] hover:text-[#94A3B8]">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {loginError && <p className="text-red-400 text-xs font-medium">{loginError}</p>}
            <button onClick={handleLogin} className="w-full py-3 rounded-xl bg-[#38b1ed] text-black font-bold text-sm hover:bg-[#00D0D6] transition-colors">Sign In</button>
            <p className="text-center text-[#475569] text-xs">Default password: <span className="text-[#94A3B8] font-mono">ajhoster@admin</span></p>
          </div>
        </div>
      </div>
    );
  }

  const renderSection = () => {
    switch (section) {
      case "overview":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-display font-black text-white mb-1">Welcome back</h2>
              <p className="text-[#64748B] text-sm">Manage all your website content from here. Changes are saved to Firebase and go live instantly.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {nav.filter(n => n.id !== "overview").map(item => (
                <button key={item.id} onClick={() => setSection(item.id)}
                  className="bg-[#0D1526] border border-white/8 rounded-2xl p-5 text-left hover:border-[#38b1ed]/40 hover:bg-[#0D2035] transition-all group">
                  <item.icon className="w-6 h-6 text-[#38b1ed] mb-3" />
                  <div className="font-bold text-white text-sm mb-1">{item.label}</div>
                  <div className="flex items-center gap-1 text-[#475569] text-xs font-medium group-hover:text-[#38b1ed] transition-colors">
                    Edit content <ChevronRight className="w-3 h-3" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case "topbar":
        return (
          <div className="space-y-5">
            <SectionHeader title="Top Bar" desc="The announcement bar at the very top of every page." />
            <Card title="Promo Message">
              <Field label="Promo Text" value={topbar.promoText} onChange={v => setTopbar(p => ({ ...p, promoText: v }))} hint="Scrolling marquee text shown in the top bar" />
              <Field label="Promo Code" value={topbar.promoCode} onChange={v => setTopbar(p => ({ ...p, promoCode: v }))} hint="Discount code highlighted inside the promo badge" />
            </Card>
            <Card title="Contact Details (Top Bar)">
              <Field label="Phone Number" value={topbar.phone} onChange={v => setTopbar(p => ({ ...p, phone: v }))} />
              <Field label="Email Address" value={topbar.email} onChange={v => setTopbar(p => ({ ...p, email: v }))} />
            </Card>
            <SaveBar onSave={() => doSave("topbar", topbar)} saving={saving} saved={saved} />
          </div>
        );

      case "navbar":
        return (
          <div className="space-y-5">
            <SectionHeader title="Navigation Bar" desc="Top navigation buttons and links. Nav order: Home → Hosting → Domains → About → Contact" />
            <Card title="CTA Button">
              <Field label="Button Text" value={navbar.ctaText} onChange={v => setNavbar(p => ({ ...p, ctaText: v }))} />
              <Field label="Button Link (URL)" value={navbar.ctaLink} onChange={v => setNavbar(p => ({ ...p, ctaLink: v }))} />
            </Card>
            <Card title="Login Button">
              <Field label="Login Text" value={navbar.loginText} onChange={v => setNavbar(p => ({ ...p, loginText: v }))} />
              <Field label="Login Link (URL)" value={navbar.loginLink} onChange={v => setNavbar(p => ({ ...p, loginLink: v }))} />
            </Card>
            <SaveBar onSave={() => doSave("navbar", navbar)} saving={saving} saved={saved} />
          </div>
        );

      case "hero":
        return (
          <div className="space-y-5">
            <SectionHeader title="Hero Section" desc="The first thing visitors see on the homepage." />
            <Card title="Badge & Headlines">
              <Field label="Status Badge Text" value={hero.badgeText} onChange={v => setHero(p => ({ ...p, badgeText: v }))} />
              <Field label="Headline Line 1" value={hero.headline1} onChange={v => setHero(p => ({ ...p, headline1: v }))} />
              <Field label="Headline Line 2" value={hero.headline2} onChange={v => setHero(p => ({ ...p, headline2: v }))} />
              <Field label="Headline Line 3 (Gradient)" value={hero.headline3} onChange={v => setHero(p => ({ ...p, headline3: v }))} />
              <Field label="Subtitle Paragraph" value={hero.subtitle} onChange={v => setHero(p => ({ ...p, subtitle: v }))} textarea />
            </Card>
            <Card title="Buttons">
              <Field label="Primary Button Text" value={hero.ctaPrimaryText} onChange={v => setHero(p => ({ ...p, ctaPrimaryText: v }))} />
              <Field label="Primary Button Link" value={hero.ctaPrimaryLink} onChange={v => setHero(p => ({ ...p, ctaPrimaryLink: v }))} />
              <Field label="Secondary Button Text" value={hero.ctaSecondaryText} onChange={v => setHero(p => ({ ...p, ctaSecondaryText: v }))} />
              <Field label="Secondary Button Link" value={hero.ctaSecondaryLink} onChange={v => setHero(p => ({ ...p, ctaSecondaryLink: v }))} />
            </Card>
            <Card title="Floating Badges">
              <Field label="Uptime Badge Text" value={hero.uptimeBadge} onChange={v => setHero(p => ({ ...p, uptimeBadge: v }))} />
              <Field label="Speed Badge Text" value={hero.speedBadge} onChange={v => setHero(p => ({ ...p, speedBadge: v }))} />
            </Card>
            <Card title="Feature Bullet Points">
              {hero.featureItems.map((item, i) => (
                <div key={i} className="flex gap-2">
                  <input value={item} onChange={e => { const next = [...hero.featureItems]; next[i] = e.target.value; setHero(p => ({ ...p, featureItems: next })); }}
                    className="flex-1 bg-[#0D1526] border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-[#38b1ed]/60" />
                  <button onClick={() => setHero(p => ({ ...p, featureItems: p.featureItems.filter((_, j) => j !== i) }))} className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button onClick={() => setHero(p => ({ ...p, featureItems: [...p.featureItems, "New Feature"] }))} className="flex items-center gap-2 text-[#38b1ed] text-sm font-medium hover:underline">
                <Plus className="w-4 h-4" /> Add Feature
              </button>
            </Card>
            <SaveBar onSave={() => doSave("hero", hero)} saving={saving} saved={saved} />
          </div>
        );

      case "hosting-plans":
        return (
          <div className="space-y-5">
            <SectionHeader title="Home Hosting Plans" desc="Pricing cards shown on the homepage." />
            <Card title="Section Header">
              <Field label="Section Title" value={hostingPlans.sectionTitle} onChange={v => setHostingPlans(p => ({ ...p, sectionTitle: v }))} />
              <Field label="Section Subtitle" value={hostingPlans.sectionSubtitle} onChange={v => setHostingPlans(p => ({ ...p, sectionSubtitle: v }))} textarea />
            </Card>
            {hostingPlans.plans.map((plan, i) => (
              <Card key={i} title={`Plan ${i + 1}: ${plan.name}`}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Plan Name" value={plan.name} onChange={v => updateHostingPlan(i, "name", v)} />
                  <Field label="Tagline" value={plan.tagline} onChange={v => updateHostingPlan(i, "tagline", v)} />
                  <Field label="Monthly Price (USD)" value={plan.priceMonthly !== null ? String(plan.priceMonthly) : ""} onChange={v => updateHostingPlan(i, "priceMonthly", v === "" ? null : parseFloat(v) || null)} type="number" hint="Leave blank for 'Custom'" />
                  <Field label="Annual Price (USD/mo)" value={plan.priceAnnual !== null ? String(plan.priceAnnual ?? "") : ""} onChange={v => updateHostingPlan(i, "priceAnnual", v === "" ? null : parseFloat(v) || null)} type="number" hint="Price per month when billed yearly" />
                  <Field label="CTA Button Text" value={plan.cta} onChange={v => updateHostingPlan(i, "cta", v)} />
                  <div className="sm:col-span-2">
                    <Field label="Buy Link (URL)" value={plan.link} onChange={v => updateHostingPlan(i, "link", v)} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#94A3B8] uppercase tracking-wide">Features</label>
                  {plan.features.map((feat, fi) => (
                    <div key={fi} className="flex gap-2">
                      <input value={feat} onChange={e => { const next = [...plan.features]; next[fi] = e.target.value; updateHostingPlan(i, "features", next); }}
                        className="flex-1 bg-[#060A14] border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-[#38b1ed]/60" />
                      <button onClick={() => updateHostingPlan(i, "features", plan.features.filter((_, j) => j !== fi))} className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                  <button onClick={() => updateHostingPlan(i, "features", [...plan.features, "New feature"])} className="flex items-center gap-1.5 text-[#38b1ed] text-xs font-medium hover:underline mt-1">
                    <Plus className="w-3.5 h-3.5" /> Add Feature
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <input type="checkbox" id={`hp-hl-${i}`} checked={plan.highlight} onChange={e => updateHostingPlan(i, "highlight", e.target.checked)} className="w-4 h-4 accent-[#38b1ed]" />
                  <label htmlFor={`hp-hl-${i}`} className="text-sm text-[#94A3B8] font-medium">Mark as "Most Popular"</label>
                </div>
              </Card>
            ))}
            <SaveBar onSave={() => doSave("hostingPlans", hostingPlans)} saving={saving} saved={saved} />
          </div>
        );

      case "cta":
        return (
          <div className="space-y-5">
            <SectionHeader title="CTA Section" desc="The call-to-action banner near the bottom of the homepage." />
            <Card title="Content">
              <Field label="Title" value={cta.title} onChange={v => setCta(p => ({ ...p, title: v }))} />
              <Field label="Subtitle" value={cta.subtitle} onChange={v => setCta(p => ({ ...p, subtitle: v }))} textarea />
            </Card>
            <Card title="Buttons">
              <Field label="Primary Button Text" value={cta.ctaPrimaryText} onChange={v => setCta(p => ({ ...p, ctaPrimaryText: v }))} />
              <Field label="Primary Button Link" value={cta.ctaPrimaryLink} onChange={v => setCta(p => ({ ...p, ctaPrimaryLink: v }))} />
              <Field label="Secondary Button Text" value={cta.ctaSecondaryText} onChange={v => setCta(p => ({ ...p, ctaSecondaryText: v }))} />
              <Field label="Secondary Button Link" value={cta.ctaSecondaryLink} onChange={v => setCta(p => ({ ...p, ctaSecondaryLink: v }))} />
            </Card>
            <SaveBar onSave={() => doSave("cta", cta)} saving={saving} saved={saved} />
          </div>
        );

      case "testimonials":
        return (
          <div className="space-y-5">
            <SectionHeader title="Testimonials" desc="Customer reviews shown on the homepage." />
            <Card title="Section Header">
              <Field label="Section Title" value={testimonials.sectionTitle} onChange={v => setTestimonials(p => ({ ...p, sectionTitle: v }))} />
              <Field label="Section Subtitle" value={testimonials.sectionSubtitle} onChange={v => setTestimonials(p => ({ ...p, sectionSubtitle: v }))} />
            </Card>
            <Card title="Stats Bar">
              <div className="grid sm:grid-cols-3 gap-4">
                <Field label="Rating Stat" value={testimonials.statRating} onChange={v => setTestimonials(p => ({ ...p, statRating: v }))} />
                <Field label="Customers Stat" value={testimonials.statCustomers} onChange={v => setTestimonials(p => ({ ...p, statCustomers: v }))} />
                <Field label="Renewal Rate Stat" value={testimonials.statRenewal} onChange={v => setTestimonials(p => ({ ...p, statRenewal: v }))} />
              </div>
            </Card>
            {testimonials.items.map((item, i) => (
              <Card key={i} title={`Review ${i + 1}`}>
                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="Full Name" value={item.name} onChange={v => updateTestimonial(i, "name", v)} />
                  <Field label="Role / Title" value={item.role} onChange={v => updateTestimonial(i, "role", v)} />
                  <Field label="Initials (2 letters)" value={item.initials} onChange={v => updateTestimonial(i, "initials", v)} />
                </div>
                <Field label="Review Text" value={item.text} onChange={v => updateTestimonial(i, "text", v)} textarea />
                <button onClick={() => setTestimonials(p => ({ ...p, items: p.items.filter((_, j) => j !== i) }))} className="flex items-center gap-1.5 text-red-400 text-xs font-medium hover:underline">
                  <Trash2 className="w-3.5 h-3.5" /> Remove Review
                </button>
              </Card>
            ))}
            <button onClick={() => setTestimonials(p => ({ ...p, items: [...p.items, { name: "New Reviewer", role: "Role", initials: "NR", text: "Review text here." }] }))}
              className="flex items-center gap-2 text-[#38b1ed] text-sm font-medium border border-[#38b1ed]/30 rounded-xl px-4 py-2.5 hover:bg-[#38b1ed]/10 transition-colors">
              <Plus className="w-4 h-4" /> Add New Review
            </button>
            <SaveBar onSave={() => doSave("testimonials", testimonials)} saving={saving} saved={saved} />
          </div>
        );

      case "footer":
        return (
          <div className="space-y-5">
            <SectionHeader title="Footer" desc="Bottom section of every page. Manage link columns, social media, and branding." />
            <Card title="Brand">
              <Field label="Company Tagline" value={footer.tagline} onChange={v => setFooter(p => ({ ...p, tagline: v }))} textarea />
              <Field label="Copyright Name (shown as © {year} ...)" value={footer.copyright} onChange={v => setFooter(p => ({ ...p, copyright: v }))} />
            </Card>
            <Card title="Social Media Links">
              <Field label="Twitter / X URL" value={footer.twitterLink} onChange={v => setFooter(p => ({ ...p, twitterLink: v }))} />
              <Field label="Facebook URL" value={footer.facebookLink} onChange={v => setFooter(p => ({ ...p, facebookLink: v }))} />
              <Field label="Instagram URL" value={footer.instagramLink} onChange={v => setFooter(p => ({ ...p, instagramLink: v }))} />
              <Field label="LinkedIn URL" value={footer.linkedinLink} onChange={v => setFooter(p => ({ ...p, linkedinLink: v }))} />
              <Field label="GitHub URL" value={footer.githubLink} onChange={v => setFooter(p => ({ ...p, githubLink: v }))} />
            </Card>
            {/* Link columns */}
            {(footer.columns ?? []).map((col, ci) => (
              <Card key={ci} title={`Column ${ci + 1}: ${col.title}`}>
                <Field label="Column Heading" value={col.title} onChange={v => updateColumn(ci, "title", v)} />
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#94A3B8] uppercase tracking-wide">Links</label>
                  {col.links.map((link, li) => (
                    <div key={li} className="grid grid-cols-2 gap-2 items-center">
                      <input value={link.text} onChange={e => updateColumnLink(ci, li, "text", e.target.value)} placeholder="Link Text"
                        className="bg-[#060A14] border border-white/10 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-[#38b1ed]/60" />
                      <div className="flex gap-2">
                        <input value={link.href} onChange={e => updateColumnLink(ci, li, "href", e.target.value)} placeholder="URL or /path"
                          className="flex-1 bg-[#060A14] border border-white/10 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-[#38b1ed]/60" />
                        <button onClick={() => removeColumnLink(ci, li)} className="p-1.5 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors shrink-0">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button onClick={() => addColumnLink(ci)} className="flex items-center gap-1.5 text-[#38b1ed] text-xs font-medium hover:underline mt-1">
                    <Plus className="w-3.5 h-3.5" /> Add Link
                  </button>
                </div>
                <button onClick={() => removeColumn(ci)} className="flex items-center gap-1.5 text-red-400 text-xs font-medium hover:underline">
                  <Trash2 className="w-3.5 h-3.5" /> Remove This Column
                </button>
              </Card>
            ))}
            <button onClick={addColumn} className="flex items-center gap-2 text-[#38b1ed] text-sm font-medium border border-[#38b1ed]/30 rounded-xl px-4 py-2.5 hover:bg-[#38b1ed]/10 transition-colors">
              <Plus className="w-4 h-4" /> Add Footer Column
            </button>
            <SaveBar onSave={() => doSave("footer", footer)} saving={saving} saved={saved} />
          </div>
        );

      case "contact":
        return (
          <div className="space-y-5">
            <SectionHeader title="Contact Info" desc="Contact details shown throughout the site." />
            <Card title="Contact Details">
              <Field label="Phone Number" value={contact.phone} onChange={v => setContact(p => ({ ...p, phone: v }))} />
              <Field label="Email Address" value={contact.email} onChange={v => setContact(p => ({ ...p, email: v }))} />
              <Field label="Live Chat URL" value={contact.liveChat} onChange={v => setContact(p => ({ ...p, liveChat: v }))} />
              <Field label="Support Ticket URL" value={contact.ticketLink} onChange={v => setContact(p => ({ ...p, ticketLink: v }))} />
            </Card>
            <SaveBar onSave={() => doSave("contact", contact)} saving={saving} saved={saved} />
          </div>
        );

      case "domains":
        return (
          <div className="space-y-5">
            <SectionHeader title="Domains Page" desc="Edit every section of the /domains page." />
            <Card title="Hero Section">
              <Field label="Badge Text" value={domains.hero.badge} onChange={v => setDomains(p => ({ ...p, hero: { ...p.hero, badge: v } }))} />
              <Field label="Title (use \\n for line break)" value={domains.hero.title} onChange={v => setDomains(p => ({ ...p, hero: { ...p.hero, title: v } }))} textarea />
              <Field label="Subtitle" value={domains.hero.subtitle} onChange={v => setDomains(p => ({ ...p, hero: { ...p.hero, subtitle: v } }))} textarea />
              <Field label="Primary Button Text" value={domains.hero.primaryText} onChange={v => setDomains(p => ({ ...p, hero: { ...p.hero, primaryText: v } }))} />
              <Field label="Primary Button Link" value={domains.hero.primaryLink} onChange={v => setDomains(p => ({ ...p, hero: { ...p.hero, primaryLink: v } }))} />
              <Field label="Secondary Button Text" value={domains.hero.secondaryText} onChange={v => setDomains(p => ({ ...p, hero: { ...p.hero, secondaryText: v } }))} />
              <Field label="Secondary Button Link" value={domains.hero.secondaryLink} onChange={v => setDomains(p => ({ ...p, hero: { ...p.hero, secondaryLink: v } }))} />
            </Card>
            <Card title="TLD Pricing Section">
              <Field label="Section Title" value={domains.tldSection.title} onChange={v => setDomains(p => ({ ...p, tldSection: { ...p.tldSection, title: v } }))} />
              <Field label="Section Subtitle" value={domains.tldSection.subtitle} onChange={v => setDomains(p => ({ ...p, tldSection: { ...p.tldSection, subtitle: v } }))} textarea />
              <div className="space-y-2 mt-2">
                <label className="text-xs font-bold text-[#94A3B8] uppercase tracking-wide">TLD Pricing Rows</label>
                {domains.tlds.map((tld, i) => (
                  <div key={i} className="grid grid-cols-5 gap-2 items-center">
                    <input value={tld.ext} onChange={e => updateTLD(i, "ext", e.target.value)} placeholder=".com"
                      className="bg-[#060A14] border border-white/10 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-[#38b1ed]/60 font-mono" />
                    <input type="number" min="0" value={tld.register} onChange={e => updateTLD(i, "register", e.target.value)} placeholder="2775"
                      className="bg-[#060A14] border border-white/10 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-[#38b1ed]/60" />
                    <input type="number" min="0" value={tld.renew} onChange={e => updateTLD(i, "renew", e.target.value)} placeholder="3055"
                      className="bg-[#060A14] border border-white/10 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-[#38b1ed]/60" />
                    <input type="number" min="0" value={tld.transfer} onChange={e => updateTLD(i, "transfer", e.target.value)} placeholder="2775"
                      className="bg-[#060A14] border border-white/10 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-[#38b1ed]/60" />
                    <button onClick={() => setDomains(p => ({ ...p, tlds: p.tlds.filter((_, j) => j !== i) }))} className="p-1.5 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors justify-self-center">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                <div className="grid grid-cols-5 gap-2 text-[10px] text-[#475569] font-bold uppercase tracking-wider px-1">
                  <span>Extension</span><span>Register</span><span>Renew</span><span>Transfer</span><span></span>
                </div>
                <button onClick={() => setDomains(p => ({ ...p, tlds: [...p.tlds, { ext: ".new", register: 0, renew: 0, transfer: 0 }] }))}
                  className="flex items-center gap-1.5 text-[#38b1ed] text-xs font-medium hover:underline">
                  <Plus className="w-3.5 h-3.5" /> Add TLD Row
                </button>
              </div>
            </Card>
            <Card title="Features Section">
              <Field label="Section Title" value={domains.featuresSection.title} onChange={v => setDomains(p => ({ ...p, featuresSection: { ...p.featuresSection, title: v } }))} />
              <Field label="Section Subtitle" value={domains.featuresSection.subtitle} onChange={v => setDomains(p => ({ ...p, featuresSection: { ...p.featuresSection, subtitle: v } }))} textarea />
              {domains.featureItems.map((item, i) => (
                <div key={i} className="border border-white/8 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-[#64748B] font-bold">Feature {i + 1}</span>
                    <button onClick={() => setDomains(p => ({ ...p, featureItems: p.featureItems.filter((_, j) => j !== i) }))} className="p-1 text-red-400 hover:bg-red-400/10 rounded transition-colors">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                  <Field label="Title" value={item.title} onChange={v => { const next = [...domains.featureItems]; next[i] = { ...next[i], title: v }; setDomains(p => ({ ...p, featureItems: next })); }} />
                  <Field label="Description" value={item.desc} onChange={v => { const next = [...domains.featureItems]; next[i] = { ...next[i], desc: v }; setDomains(p => ({ ...p, featureItems: next })); }} textarea />
                </div>
              ))}
              <button onClick={() => setDomains(p => ({ ...p, featureItems: [...p.featureItems, { title: "New Feature", desc: "Feature description." }] }))}
                className="flex items-center gap-1.5 text-[#38b1ed] text-xs font-medium hover:underline">
                <Plus className="w-3.5 h-3.5" /> Add Feature
              </button>
            </Card>
            <Card title="Why Choose Us Section">
              <Field label="Section Title" value={domains.whySection.title} onChange={v => setDomains(p => ({ ...p, whySection: { ...p.whySection, title: v } }))} />
              <Field label="Section Subtitle" value={domains.whySection.subtitle} onChange={v => setDomains(p => ({ ...p, whySection: { ...p.whySection, subtitle: v } }))} textarea />
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#94A3B8] uppercase tracking-wide">Bullet Points</label>
                {domains.whySection.items.map((item, i) => (
                  <div key={i} className="flex gap-2">
                    <input value={item} onChange={e => { const next = [...domains.whySection.items]; next[i] = e.target.value; setDomains(p => ({ ...p, whySection: { ...p.whySection, items: next } })); }}
                      className="flex-1 bg-[#060A14] border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-[#38b1ed]/60" />
                    <button onClick={() => setDomains(p => ({ ...p, whySection: { ...p.whySection, items: p.whySection.items.filter((_, j) => j !== i) } }))} className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                <button onClick={() => setDomains(p => ({ ...p, whySection: { ...p.whySection, items: [...p.whySection.items, "New reason"] } }))}
                  className="flex items-center gap-1.5 text-[#38b1ed] text-xs font-medium hover:underline">
                  <Plus className="w-3.5 h-3.5" /> Add Item
                </button>
              </div>
            </Card>
            <Card title="CTA Section">
              <Field label="Title" value={domains.ctaSection.title} onChange={v => setDomains(p => ({ ...p, ctaSection: { ...p.ctaSection, title: v } }))} />
              <Field label="Subtitle" value={domains.ctaSection.subtitle} onChange={v => setDomains(p => ({ ...p, ctaSection: { ...p.ctaSection, subtitle: v } }))} textarea />
              <Field label="Primary Button Text" value={domains.ctaSection.primaryText} onChange={v => setDomains(p => ({ ...p, ctaSection: { ...p.ctaSection, primaryText: v } }))} />
              <Field label="Primary Button Link" value={domains.ctaSection.primaryLink} onChange={v => setDomains(p => ({ ...p, ctaSection: { ...p.ctaSection, primaryLink: v } }))} />
              <Field label="Secondary Button Text" value={domains.ctaSection.secondaryText} onChange={v => setDomains(p => ({ ...p, ctaSection: { ...p.ctaSection, secondaryText: v } }))} />
              <Field label="Secondary Button Link" value={domains.ctaSection.secondaryLink} onChange={v => setDomains(p => ({ ...p, ctaSection: { ...p.ctaSection, secondaryLink: v } }))} />
            </Card>
            <SaveBar onSave={() => doSave("domains", domains)} saving={saving} saved={saved} />
          </div>
        );

      case "shared-hosting":
        return (
          <div className="space-y-5">
            <SectionHeader title="Shared Hosting Page" desc="Edit hero, plans (monthly/annual pricing), and CTA for /hosting/shared." />
            <Card title="Hero Section">
              <Field label="Badge Text" value={sharedHosting.hero.badge} onChange={v => setSharedHosting(p => ({ ...p, hero: { ...p.hero, badge: v } }))} />
              <Field label="Title Line 1" value={sharedHosting.hero.title1} onChange={v => setSharedHosting(p => ({ ...p, hero: { ...p.hero, title1: v } }))} />
              <Field label="Title Line 2 (Gradient)" value={sharedHosting.hero.title2} onChange={v => setSharedHosting(p => ({ ...p, hero: { ...p.hero, title2: v } }))} />
              <Field label="Subtitle" value={sharedHosting.hero.subtitle} onChange={v => setSharedHosting(p => ({ ...p, hero: { ...p.hero, subtitle: v } }))} textarea />
              <Field label="Primary Button Text" value={sharedHosting.hero.primaryText} onChange={v => setSharedHosting(p => ({ ...p, hero: { ...p.hero, primaryText: v } }))} />
              <Field label="Primary Button Link" value={sharedHosting.hero.primaryLink} onChange={v => setSharedHosting(p => ({ ...p, hero: { ...p.hero, primaryLink: v } }))} />
              <Field label="Secondary Button Text" value={sharedHosting.hero.secondaryText} onChange={v => setSharedHosting(p => ({ ...p, hero: { ...p.hero, secondaryText: v } }))} />
              <Field label="Secondary Button Link" value={sharedHosting.hero.secondaryLink} onChange={v => setSharedHosting(p => ({ ...p, hero: { ...p.hero, secondaryLink: v } }))} />
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#94A3B8] uppercase tracking-wide">Feature Checklist</label>
                {sharedHosting.hero.features.map((f, i) => (
                  <div key={i} className="flex gap-2">
                    <input value={f} onChange={e => { const next = [...sharedHosting.hero.features]; next[i] = e.target.value; setSharedHosting(p => ({ ...p, hero: { ...p.hero, features: next } })); }}
                      className="flex-1 bg-[#060A14] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#38b1ed]/60" />
                    <button onClick={() => setSharedHosting(p => ({ ...p, hero: { ...p.hero, features: p.hero.features.filter((_, j) => j !== i) } }))} className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                <button onClick={() => setSharedHosting(p => ({ ...p, hero: { ...p.hero, features: [...p.hero.features, "New feature"] } }))} className="flex items-center gap-1.5 text-[#38b1ed] text-xs font-medium hover:underline">
                  <Plus className="w-3.5 h-3.5" /> Add Feature
                </button>
              </div>
            </Card>
            <Card title="Plans Section Header">
              <Field label="Section Title" value={sharedHosting.plansSection.title} onChange={v => setSharedHosting(p => ({ ...p, plansSection: { ...p.plansSection, title: v } }))} />
              <Field label="Section Subtitle" value={sharedHosting.plansSection.subtitle} onChange={v => setSharedHosting(p => ({ ...p, plansSection: { ...p.plansSection, subtitle: v } }))} textarea />
            </Card>
            <PlanEditor plans={sharedHosting.plans} onChange={plans => setSharedHosting(p => ({ ...p, plans }))} />
            <Card title="CTA Section">
              <Field label="Title" value={sharedHosting.cta.title} onChange={v => setSharedHosting(p => ({ ...p, cta: { ...p.cta, title: v } }))} />
              <Field label="Subtitle" value={sharedHosting.cta.subtitle} onChange={v => setSharedHosting(p => ({ ...p, cta: { ...p.cta, subtitle: v } }))} textarea />
              <Field label="Primary Button Text" value={sharedHosting.cta.primaryText} onChange={v => setSharedHosting(p => ({ ...p, cta: { ...p.cta, primaryText: v } }))} />
              <Field label="Primary Button Link" value={sharedHosting.cta.primaryLink} onChange={v => setSharedHosting(p => ({ ...p, cta: { ...p.cta, primaryLink: v } }))} />
              <Field label="Secondary Button Text" value={sharedHosting.cta.secondaryText} onChange={v => setSharedHosting(p => ({ ...p, cta: { ...p.cta, secondaryText: v } }))} />
              <Field label="Secondary Button Link" value={sharedHosting.cta.secondaryLink} onChange={v => setSharedHosting(p => ({ ...p, cta: { ...p.cta, secondaryLink: v } }))} />
            </Card>
            <SaveBar onSave={() => doSave("sharedHosting", sharedHosting)} saving={saving} saved={saved} />
          </div>
        );

      case "vps-hosting":
        return (
          <div className="space-y-5">
            <SectionHeader title="VPS Hosting Page" desc="Edit hero, plans (monthly/annual), and CTA for /hosting/vps." />
            <Card title="Hero Section">
              <Field label="Badge Text" value={vpsHosting.hero.badge} onChange={v => setVpsHosting(p => ({ ...p, hero: { ...p.hero, badge: v } }))} />
              <Field label="Title Line 1" value={vpsHosting.hero.title1} onChange={v => setVpsHosting(p => ({ ...p, hero: { ...p.hero, title1: v } }))} />
              <Field label="Title Line 2 (Gradient)" value={vpsHosting.hero.title2} onChange={v => setVpsHosting(p => ({ ...p, hero: { ...p.hero, title2: v } }))} />
              <Field label="Subtitle" value={vpsHosting.hero.subtitle} onChange={v => setVpsHosting(p => ({ ...p, hero: { ...p.hero, subtitle: v } }))} textarea />
              <Field label="Primary Button Text" value={vpsHosting.hero.primaryText} onChange={v => setVpsHosting(p => ({ ...p, hero: { ...p.hero, primaryText: v } }))} />
              <Field label="Primary Button Link" value={vpsHosting.hero.primaryLink} onChange={v => setVpsHosting(p => ({ ...p, hero: { ...p.hero, primaryLink: v } }))} />
              <Field label="Secondary Button Text" value={vpsHosting.hero.secondaryText} onChange={v => setVpsHosting(p => ({ ...p, hero: { ...p.hero, secondaryText: v } }))} />
              <Field label="Secondary Button Link" value={vpsHosting.hero.secondaryLink} onChange={v => setVpsHosting(p => ({ ...p, hero: { ...p.hero, secondaryLink: v } }))} />
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#94A3B8] uppercase tracking-wide">Feature Checklist</label>
                {vpsHosting.hero.features.map((f, i) => (
                  <div key={i} className="flex gap-2">
                    <input value={f} onChange={e => { const next = [...vpsHosting.hero.features]; next[i] = e.target.value; setVpsHosting(p => ({ ...p, hero: { ...p.hero, features: next } })); }}
                      className="flex-1 bg-[#060A14] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#38b1ed]/60" />
                    <button onClick={() => setVpsHosting(p => ({ ...p, hero: { ...p.hero, features: p.hero.features.filter((_, j) => j !== i) } }))} className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                <button onClick={() => setVpsHosting(p => ({ ...p, hero: { ...p.hero, features: [...p.hero.features, "New feature"] } }))} className="flex items-center gap-1.5 text-[#38b1ed] text-xs font-medium hover:underline">
                  <Plus className="w-3.5 h-3.5" /> Add Feature
                </button>
              </div>
            </Card>
            <Card title="Plans Section Header">
              <Field label="Section Title" value={vpsHosting.plansSection.title} onChange={v => setVpsHosting(p => ({ ...p, plansSection: { ...p.plansSection, title: v } }))} />
              <Field label="Section Subtitle" value={vpsHosting.plansSection.subtitle} onChange={v => setVpsHosting(p => ({ ...p, plansSection: { ...p.plansSection, subtitle: v } }))} textarea />
            </Card>
            <PlanEditor plans={vpsHosting.plans} onChange={plans => setVpsHosting(p => ({ ...p, plans }))} />
            <Card title="CTA Section">
              <Field label="Title" value={vpsHosting.cta.title} onChange={v => setVpsHosting(p => ({ ...p, cta: { ...p.cta, title: v } }))} />
              <Field label="Subtitle" value={vpsHosting.cta.subtitle} onChange={v => setVpsHosting(p => ({ ...p, cta: { ...p.cta, subtitle: v } }))} textarea />
              <Field label="Primary Button Text" value={vpsHosting.cta.primaryText} onChange={v => setVpsHosting(p => ({ ...p, cta: { ...p.cta, primaryText: v } }))} />
              <Field label="Primary Button Link" value={vpsHosting.cta.primaryLink} onChange={v => setVpsHosting(p => ({ ...p, cta: { ...p.cta, primaryLink: v } }))} />
              <Field label="Secondary Button Text" value={vpsHosting.cta.secondaryText} onChange={v => setVpsHosting(p => ({ ...p, cta: { ...p.cta, secondaryText: v } }))} />
              <Field label="Secondary Button Link" value={vpsHosting.cta.secondaryLink} onChange={v => setVpsHosting(p => ({ ...p, cta: { ...p.cta, secondaryLink: v } }))} />
            </Card>
            <SaveBar onSave={() => doSave("vpsHosting", vpsHosting)} saving={saving} saved={saved} />
          </div>
        );

      case "wordpress-hosting":
        return (
          <div className="space-y-5">
            <SectionHeader title="WordPress Hosting Page" desc="Edit hero, plans (monthly/annual), and CTA for /hosting/wordpress." />
            <Card title="Hero Section">
              <Field label="Badge Text" value={wordpressHosting.hero.badge} onChange={v => setWordpressHosting(p => ({ ...p, hero: { ...p.hero, badge: v } }))} />
              <Field label="Title Line 1" value={wordpressHosting.hero.title1} onChange={v => setWordpressHosting(p => ({ ...p, hero: { ...p.hero, title1: v } }))} />
              <Field label="Title Line 2 (Gradient)" value={wordpressHosting.hero.title2} onChange={v => setWordpressHosting(p => ({ ...p, hero: { ...p.hero, title2: v } }))} />
              <Field label="Subtitle" value={wordpressHosting.hero.subtitle} onChange={v => setWordpressHosting(p => ({ ...p, hero: { ...p.hero, subtitle: v } }))} textarea />
              <Field label="Primary Button Text" value={wordpressHosting.hero.primaryText} onChange={v => setWordpressHosting(p => ({ ...p, hero: { ...p.hero, primaryText: v } }))} />
              <Field label="Primary Button Link" value={wordpressHosting.hero.primaryLink} onChange={v => setWordpressHosting(p => ({ ...p, hero: { ...p.hero, primaryLink: v } }))} />
              <Field label="Secondary Button Text" value={wordpressHosting.hero.secondaryText} onChange={v => setWordpressHosting(p => ({ ...p, hero: { ...p.hero, secondaryText: v } }))} />
              <Field label="Secondary Button Link" value={wordpressHosting.hero.secondaryLink} onChange={v => setWordpressHosting(p => ({ ...p, hero: { ...p.hero, secondaryLink: v } }))} />
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#94A3B8] uppercase tracking-wide">Feature Checklist</label>
                {wordpressHosting.hero.features.map((f, i) => (
                  <div key={i} className="flex gap-2">
                    <input value={f} onChange={e => { const next = [...wordpressHosting.hero.features]; next[i] = e.target.value; setWordpressHosting(p => ({ ...p, hero: { ...p.hero, features: next } })); }}
                      className="flex-1 bg-[#060A14] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#38b1ed]/60" />
                    <button onClick={() => setWordpressHosting(p => ({ ...p, hero: { ...p.hero, features: p.hero.features.filter((_, j) => j !== i) } }))} className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                <button onClick={() => setWordpressHosting(p => ({ ...p, hero: { ...p.hero, features: [...p.hero.features, "New feature"] } }))} className="flex items-center gap-1.5 text-[#38b1ed] text-xs font-medium hover:underline">
                  <Plus className="w-3.5 h-3.5" /> Add Feature
                </button>
              </div>
            </Card>
            <Card title="Plans Section Header">
              <Field label="Section Title" value={wordpressHosting.plansSection.title} onChange={v => setWordpressHosting(p => ({ ...p, plansSection: { ...p.plansSection, title: v } }))} />
              <Field label="Section Subtitle" value={wordpressHosting.plansSection.subtitle} onChange={v => setWordpressHosting(p => ({ ...p, plansSection: { ...p.plansSection, subtitle: v } }))} textarea />
            </Card>
            <PlanEditor plans={wordpressHosting.plans} onChange={plans => setWordpressHosting(p => ({ ...p, plans }))} />
            <Card title="CTA Section">
              <Field label="Title" value={wordpressHosting.cta.title} onChange={v => setWordpressHosting(p => ({ ...p, cta: { ...p.cta, title: v } }))} />
              <Field label="Subtitle" value={wordpressHosting.cta.subtitle} onChange={v => setWordpressHosting(p => ({ ...p, cta: { ...p.cta, subtitle: v } }))} textarea />
              <Field label="Primary Button Text" value={wordpressHosting.cta.primaryText} onChange={v => setWordpressHosting(p => ({ ...p, cta: { ...p.cta, primaryText: v } }))} />
              <Field label="Primary Button Link" value={wordpressHosting.cta.primaryLink} onChange={v => setWordpressHosting(p => ({ ...p, cta: { ...p.cta, primaryLink: v } }))} />
              <Field label="Secondary Button Text" value={wordpressHosting.cta.secondaryText} onChange={v => setWordpressHosting(p => ({ ...p, cta: { ...p.cta, secondaryText: v } }))} />
              <Field label="Secondary Button Link" value={wordpressHosting.cta.secondaryLink} onChange={v => setWordpressHosting(p => ({ ...p, cta: { ...p.cta, secondaryLink: v } }))} />
            </Card>
            <SaveBar onSave={() => doSave("wordpressHosting", wordpressHosting)} saving={saving} saved={saved} />
          </div>
        );

      case "reseller-hosting":
        return (
          <div className="space-y-5">
            <SectionHeader title="Reseller Hosting Page" desc="Edit hero, plans (monthly/annual), and CTA for /hosting/reseller." />
            <Card title="Hero Section">
              <Field label="Badge Text" value={resellerHosting.hero.badge} onChange={v => setResellerHosting(p => ({ ...p, hero: { ...p.hero, badge: v } }))} />
              <Field label="Title Line 1" value={resellerHosting.hero.title1} onChange={v => setResellerHosting(p => ({ ...p, hero: { ...p.hero, title1: v } }))} />
              <Field label="Title Line 2 (Gradient)" value={resellerHosting.hero.title2} onChange={v => setResellerHosting(p => ({ ...p, hero: { ...p.hero, title2: v } }))} />
              <Field label="Subtitle" value={resellerHosting.hero.subtitle} onChange={v => setResellerHosting(p => ({ ...p, hero: { ...p.hero, subtitle: v } }))} textarea />
              <Field label="Primary Button Text" value={resellerHosting.hero.primaryText} onChange={v => setResellerHosting(p => ({ ...p, hero: { ...p.hero, primaryText: v } }))} />
              <Field label="Primary Button Link" value={resellerHosting.hero.primaryLink} onChange={v => setResellerHosting(p => ({ ...p, hero: { ...p.hero, primaryLink: v } }))} />
              <Field label="Secondary Button Text" value={resellerHosting.hero.secondaryText} onChange={v => setResellerHosting(p => ({ ...p, hero: { ...p.hero, secondaryText: v } }))} />
              <Field label="Secondary Button Link" value={resellerHosting.hero.secondaryLink} onChange={v => setResellerHosting(p => ({ ...p, hero: { ...p.hero, secondaryLink: v } }))} />
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#94A3B8] uppercase tracking-wide">Feature Checklist</label>
                {resellerHosting.hero.features.map((f, i) => (
                  <div key={i} className="flex gap-2">
                    <input value={f} onChange={e => { const next = [...resellerHosting.hero.features]; next[i] = e.target.value; setResellerHosting(p => ({ ...p, hero: { ...p.hero, features: next } })); }}
                      className="flex-1 bg-[#060A14] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#38b1ed]/60" />
                    <button onClick={() => setResellerHosting(p => ({ ...p, hero: { ...p.hero, features: p.hero.features.filter((_, j) => j !== i) } }))} className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                <button onClick={() => setResellerHosting(p => ({ ...p, hero: { ...p.hero, features: [...p.hero.features, "New feature"] } }))} className="flex items-center gap-1.5 text-[#38b1ed] text-xs font-medium hover:underline">
                  <Plus className="w-3.5 h-3.5" /> Add Feature
                </button>
              </div>
            </Card>
            <Card title="Plans Section Header">
              <Field label="Section Title" value={resellerHosting.plansSection.title} onChange={v => setResellerHosting(p => ({ ...p, plansSection: { ...p.plansSection, title: v } }))} />
              <Field label="Section Subtitle" value={resellerHosting.plansSection.subtitle} onChange={v => setResellerHosting(p => ({ ...p, plansSection: { ...p.plansSection, subtitle: v } }))} textarea />
            </Card>
            <PlanEditor plans={resellerHosting.plans} onChange={plans => setResellerHosting(p => ({ ...p, plans }))} />
            <Card title="CTA Section">
              <Field label="Title" value={resellerHosting.cta.title} onChange={v => setResellerHosting(p => ({ ...p, cta: { ...p.cta, title: v } }))} />
              <Field label="Subtitle" value={resellerHosting.cta.subtitle} onChange={v => setResellerHosting(p => ({ ...p, cta: { ...p.cta, subtitle: v } }))} textarea />
              <Field label="Primary Button Text" value={resellerHosting.cta.primaryText} onChange={v => setResellerHosting(p => ({ ...p, cta: { ...p.cta, primaryText: v } }))} />
              <Field label="Primary Button Link" value={resellerHosting.cta.primaryLink} onChange={v => setResellerHosting(p => ({ ...p, cta: { ...p.cta, primaryLink: v } }))} />
              <Field label="Secondary Button Text" value={resellerHosting.cta.secondaryText} onChange={v => setResellerHosting(p => ({ ...p, cta: { ...p.cta, secondaryText: v } }))} />
              <Field label="Secondary Button Link" value={resellerHosting.cta.secondaryLink} onChange={v => setResellerHosting(p => ({ ...p, cta: { ...p.cta, secondaryLink: v } }))} />
            </Card>
            <SaveBar onSave={() => doSave("resellerHosting", resellerHosting)} saving={saving} saved={saved} />
          </div>
        );

      case "pages":
        return (
          <div className="space-y-5">
            <SectionHeader title="Page Meta" desc="Hero titles and subtitles for About and Contact pages." />
            {([
              { key: "about" as const, label: "About Page" },
              { key: "contact" as const, label: "Contact Page" },
            ]).map(({ key, label }) => (
              <Card key={key} title={label}>
                <Field label="Hero Title" value={(pages[key] as { heroTitle: string }).heroTitle} onChange={v => setPages(p => ({ ...p, [key]: { ...p[key], heroTitle: v } }))} />
                <Field label="Hero Subtitle" value={(pages[key] as { heroSubtitle: string }).heroSubtitle} onChange={v => setPages(p => ({ ...p, [key]: { ...p[key], heroSubtitle: v } }))} textarea />
                {key === "about" && (
                  <Field label="Mission Statement" value={pages.about.mission} onChange={v => setPages(p => ({ ...p, about: { ...p.about, mission: v } }))} textarea />
                )}
              </Card>
            ))}
            <SaveBar onSave={() => doSave("pages", pages)} saving={saving} saved={saved} />
          </div>
        );

      case "settings":
        return (
          <div className="space-y-5">
            <SectionHeader title="Settings" desc="Admin account settings." />
            <Card title="Change Admin Password">
              <Field label="New Password" value={newPw} onChange={setNewPw} type="password" />
              <Field label="Confirm New Password" value={confirmPw} onChange={setConfirmPw} type="password" />
              {pwMsg && <p className={`text-sm font-medium ${pwMsg.includes("success") ? "text-green-400" : "text-red-400"}`}>{pwMsg}</p>}
              <button onClick={async () => {
                if (!newPw) return setPwMsg("Please enter a new password.");
                if (newPw !== confirmPw) return setPwMsg("Passwords don't match.");
                await saveSection("adminPassword", newPw);
                setNewPw(""); setConfirmPw(""); setPwMsg("Password changed successfully!");
                setTimeout(() => setPwMsg(""), 3000);
              }} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#38b1ed] text-black font-bold text-sm hover:bg-[#00D0D6] transition-colors">
                <Lock className="w-4 h-4" /> Update Password
              </button>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  const currentNav = nav.find(n => n.id === section);

  return (
    <div className="min-h-screen bg-[#050810] flex">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? "w-60" : "w-14"} shrink-0 bg-[#060A14] border-r border-white/8 flex flex-col transition-all duration-200`}>
        <div className="h-14 flex items-center gap-3 px-4 border-b border-white/8">
          {sidebarOpen && <span className="text-white font-display font-black text-sm truncate">AJ Admin</span>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="ml-auto text-[#475569] hover:text-white transition-colors">
            <Rows3 className="w-4 h-4" />
          </button>
        </div>
        <nav className="flex-1 p-2 space-y-0.5 overflow-y-auto">
          {nav.map((item, idx) => {
            const prevItem = idx > 0 ? nav[idx - 1] : null;
            const showGroupLabel = sidebarOpen && item.group && item.group !== prevItem?.group;
            return (
              <div key={item.id}>
                {showGroupLabel && (
                  <div className="px-3 pt-3 pb-1 text-[10px] font-black text-[#334155] uppercase tracking-widest">{item.group}</div>
                )}
                <button onClick={() => setSection(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${section === item.id ? "bg-[#38b1ed]/15 text-[#38b1ed]" : "text-[#64748B] hover:text-white hover:bg-white/5"}`}>
                  <item.icon className="w-4 h-4 shrink-0" />
                  {sidebarOpen && <span className="truncate">{item.label}</span>}
                </button>
              </div>
            );
          })}
        </nav>
        <div className="p-2 border-t border-white/8">
          <button onClick={() => setAuthed(false)} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#64748B] hover:text-red-400 hover:bg-red-400/10 transition-colors">
            <LogOut className="w-4 h-4 shrink-0" />
            {sidebarOpen && "Sign Out"}
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="h-14 bg-[#060A14] border-b border-white/8 flex items-center px-6 gap-3">
          <span className="text-[#475569] text-sm">Admin</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#475569]" />
          <span className="text-white text-sm font-bold">{currentNav?.label}</span>
          <div className="ml-auto flex items-center gap-3">
            <a href="/" target="_blank" className="flex items-center gap-1.5 text-xs text-[#475569] hover:text-[#38b1ed] font-medium transition-colors">
              <Eye className="w-3.5 h-3.5" /> View Site
            </a>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6 lg:p-8 max-w-3xl">
          {renderSection()}
        </div>
      </div>
    </div>
  );
}
