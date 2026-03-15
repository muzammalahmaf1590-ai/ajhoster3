import { motion } from "framer-motion";
import { useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FileText, CreditCard, Shield, AlertTriangle, Ban, Globe, Lock, ChevronRight, ArrowRight, Mail } from "lucide-react";

const terms = [
  {
    id: "acceptance", icon: FileText, color: "#38b1ed", title: "1. Acceptance of Terms",
    items: [
      { h: "Agreement", p: "By creating an account, placing an order, or using any Ajhoster service, you agree to be bound by these Terms of Service ('Terms'). If you do not agree, do not use our services." },
      { h: "Eligibility", p: "You must be at least 18 years of age to use our services. By using our services, you represent that you meet this requirement. Business entities must be legally registered." },
      { h: "Modifications", p: "Ajhoster reserves the right to update these Terms at any time. We will notify you by email at least 30 days before material changes take effect. Continued use after the effective date constitutes acceptance." },
    ]
  },
  {
    id: "services", icon: Globe, color: "#60A5FA", title: "2. Services",
    items: [
      { h: "Service Description", p: "Ajhoster provides web hosting, domain registration, VPS hosting, WordPress hosting, reseller hosting, and related services as described on our website and in your order." },
      { h: "Service Level Agreement (SLA)", p: "We guarantee 99.9% monthly network uptime. Scheduled maintenance windows (announced 48 hours in advance) are excluded from uptime calculations. SLA credits are the sole remedy for downtime." },
      { h: "Resource Usage", p: "Shared hosting plans are subject to reasonable resource usage limits. Excessive CPU, RAM or I/O usage that negatively impacts other users on the same server may result in temporary account suspension pending resolution." },
      { h: "Backups", p: "While we perform daily server backups, they are provided as a courtesy and not guaranteed. You are solely responsible for maintaining your own backups of critical data." },
    ]
  },
  {
    id: "account", icon: Lock, color: "#A78BFA", title: "3. Account Responsibilities",
    items: [
      { h: "Account Security", p: "You are responsible for maintaining the confidentiality of your cPanel, WHMCS, and client area passwords. You are responsible for all activity that occurs under your account." },
      { h: "Accurate Information", p: "You must provide accurate, current and complete information during registration and keep your account information updated. False information may result in immediate account termination." },
      { h: "Unauthorised Access", p: "You must immediately notify Ajhoster if you become aware of any unauthorized use of your account or any other security breach by contacting support@ajhoster.com." },
    ]
  },
  {
    id: "payment", icon: CreditCard, color: "#34D399", title: "4. Payment & Billing",
    items: [
      { h: "Payment Methods", p: "We accept major credit cards, debit cards, and bank transfers. All prices are in USD unless otherwise stated. Prices are subject to change with 30 days' notice." },
      { h: "Billing Cycle", p: "Services are billed in advance on a monthly or annual cycle as selected at checkout. Renewals are automatic unless you cancel before the renewal date." },
      { h: "Late Payment", p: "Accounts more than 7 days past due will be suspended. Accounts not paid within 30 days of suspension will be terminated and data permanently deleted. A $10 reactivation fee applies to reactivations." },
      { h: "Taxes", p: "Prices do not include applicable taxes. You are responsible for any taxes, duties or levies imposed by your jurisdiction on services purchased from Ajhoster." },
    ]
  },
  {
    id: "acceptable", icon: Shield, color: "#F59E0B", title: "5. Acceptable Use Policy",
    items: [
      { h: "Prohibited Content", p: "You may not use Ajhoster servers to host, transmit or store: child exploitation material, malware, phishing pages, illegal content under Pakistani or international law, or content that infringes third-party intellectual property rights." },
      { h: "Prohibited Activities", p: "Prohibited activities include: sending unsolicited bulk email (spam), running port scanners or security exploits against other systems, cryptocurrency mining, operating DDoS attack tools, or conducting fraudulent activities." },
      { h: "Resource Abuse", p: "You may not use automated tools to scrape or crawl websites at scale, run persistent processes that consume excessive CPU/RAM, or host high-traffic file sharing services without a dedicated server plan." },
      { h: "Email Policy", p: "Bulk commercial email requires explicit recipient consent. Sending spam from Ajhoster infrastructure is grounds for immediate account termination without refund. IP blacklisting due to spam activity is your responsibility." },
    ]
  },
  {
    id: "intellectual", icon: FileText, color: "#F87171", title: "6. Intellectual Property",
    items: [
      { h: "Your Content", p: "You retain all intellectual property rights to content you upload or create on our servers. By using our services, you grant Ajhoster a limited licence to host and transmit your content solely for the purpose of providing the services." },
      { h: "Ajhoster's IP", p: "All Ajhoster trademarks, logos, software, documentation, and website content are the exclusive property of Ajhoster. You may not reproduce, distribute or create derivative works without written permission." },
      { h: "DMCA Compliance", p: "We respond to valid copyright infringement notices. If your content is subject to a takedown notice, we will notify you and provide an opportunity to respond before taking action." },
    ]
  },
  {
    id: "termination", icon: Ban, color: "#F59E0B", title: "7. Termination",
    items: [
      { h: "By You", p: "You may cancel your account at any time from your client area. Cancellation takes effect at the end of the current billing period. Data is retained for 14 days after cancellation, after which it is permanently deleted." },
      { h: "By Ajhoster", p: "We may terminate or suspend your account immediately without notice for: material breach of these Terms, illegal activity, non-payment, or activity that threatens our infrastructure or other customers." },
      { h: "Effect of Termination", p: "Upon termination, your right to use our services immediately ceases. Any outstanding invoices become immediately due. Data associated with terminated accounts is permanently deleted after 14 days." },
    ]
  },
  {
    id: "liability", icon: AlertTriangle, color: "#F87171", title: "8. Limitation of Liability",
    items: [
      { h: "No Warranties", p: "Services are provided 'as is' without warranties of any kind, either express or implied. We do not warrant that services will be error-free or uninterrupted, or that any data will be retained." },
      { h: "Liability Cap", p: "Ajhoster's total cumulative liability to you for any cause whatsoever shall be limited to the amount paid by you in the 3 months prior to the event giving rise to the claim." },
      { h: "Exclusions", p: "In no event shall Ajhoster be liable for indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, goodwill, or business opportunities, even if advised of the possibility of such damages." },
      { h: "Indemnification", p: "You agree to indemnify and hold Ajhoster harmless from any claims, losses, damages, liabilities, and expenses arising from your use of our services, violation of these Terms, or infringement of third-party rights." },
    ]
  },
  {
    id: "governing", icon: Globe, color: "#60A5FA", title: "9. Governing Law & Disputes",
    items: [
      { h: "Governing Law", p: "These Terms are governed by and construed in accordance with the laws of the Islamic Republic of Pakistan, without regard to conflict of law principles." },
      { h: "Dispute Resolution", p: "Any disputes arising from these Terms or our services shall first be attempted to be resolved through good-faith negotiation. If unresolved within 30 days, disputes shall be subject to binding arbitration in Karachi, Pakistan." },
      { h: "Jurisdiction", p: "For matters not subject to arbitration, you consent to the exclusive jurisdiction of the courts located in Karachi, Sindh, Pakistan." },
    ]
  },
];

function TermSection({ term }: { term: typeof terms[0] }) {
  return (
    <motion.div id={term.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl border border-white/6 overflow-hidden" style={{ background: "rgba(13,21,38,0.6)" }}>
      <div className="flex items-center gap-3 p-5 border-b border-white/5">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${term.color}15`, border: `1px solid ${term.color}25` }}>
          <term.icon className="w-4 h-4" style={{ color: term.color }} />
        </div>
        <h2 className="text-base font-bold text-white">{term.title}</h2>
      </div>
      <div className="p-5 space-y-4">
        {term.items.map((item, i) => (
          <div key={i}>
            <h3 className="text-sm font-bold text-white mb-1.5">{item.h}</h3>
            <p className="text-sm text-[#64748B] leading-relaxed">{item.p}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function TermsPage() {
  const [active, setActive] = useState("acceptance");

  return (
    <div className="min-h-screen bg-[#080E1B] flex flex-col font-sans">
      <TopBar /><Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="pt-36 pb-14 bg-[#080E1B] relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[250px] opacity-8 rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse,#60A5FA 0%,transparent 70%)", filter: "blur(80px)" }} />
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
              <FileText className="w-3 h-3" /> Last Updated: March 2025
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-display font-black text-white mb-4">
              Terms of <span style={{ background: "linear-gradient(135deg,#60A5FA,#818CF8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Service</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-[#94A3B8] text-sm leading-relaxed">
              These Terms govern your use of Ajhoster services. By using our services, you agree to these terms. Please read them carefully.
            </motion.p>
          </div>
        </section>

        {/* Quick summary cards */}
        <section className="pb-12 bg-[#080E1B]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { icon: Shield, title: "Fair & Transparent", desc: "No hidden clauses. We write plain language so you understand what you're agreeing to.", color: "#38b1ed" },
                { icon: AlertTriangle, title: "Acceptable Use", desc: "Keep it legal, ethical, and spam-free. We take abuse reports seriously and act quickly.", color: "#F59E0B" },
                { icon: CreditCard, title: "30-Day Guarantee", desc: "Not happy? See our Refund Policy for a 30-day money-back guarantee on qualifying plans.", color: "#34D399" },
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="rounded-xl p-4 border border-white/6 flex gap-3" style={{ background: "rgba(13,21,38,0.6)" }}>
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${item.color}12`, border: `1px solid ${item.color}25` }}>
                    <item.icon className="w-4.5 h-4.5" style={{ color: item.color }} />
                  </div>
                  <div><div className="text-sm font-bold text-white mb-0.5">{item.title}</div><div className="text-xs text-[#64748B]">{item.desc}</div></div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="pb-20 bg-[#080E1B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-4 gap-8">
              {/* Sticky TOC */}
              <div className="hidden lg:block">
                <div className="sticky top-28 rounded-2xl border border-white/7 p-4" style={{ background: "rgba(13,21,38,0.7)" }}>
                  <div className="text-xs font-bold text-[#475569] uppercase tracking-wider mb-4">Sections</div>
                  <nav className="space-y-1">
                    {terms.map((t) => (
                      <button key={t.id} onClick={() => { setActive(t.id); document.getElementById(t.id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-xs font-medium transition-all"
                        style={active === t.id ? { background: `${t.color}12`, color: t.color } : { color: "#64748B" }}>
                        <t.icon className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{t.title}</span>
                        {active === t.id && <ChevronRight className="w-3 h-3 ml-auto shrink-0" />}
                      </button>
                    ))}
                  </nav>
                  <div className="mt-4 pt-4 border-t border-white/6">
                    <a href="/contact" className="flex items-center gap-2 text-xs text-[#38b1ed] font-semibold hover:underline">
                      <Mail className="w-3.5 h-3.5" /> Questions? Contact Us
                    </a>
                  </div>
                </div>
              </div>
              {/* Terms sections */}
              <div className="lg:col-span-3 space-y-5">
                {terms.map((t) => <TermSection key={t.id} term={t} />)}
                <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl border border-blue-500/20 p-6 text-center" style={{ background: "rgba(13,21,38,0.6)" }}>
                  <h3 className="text-base font-bold text-white mb-2">Questions About These Terms?</h3>
                  <p className="text-sm text-[#64748B] mb-4">If anything in these Terms is unclear or you need further explanation, please don't hesitate to contact us.</p>
                  <a href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white" style={{ background: "linear-gradient(135deg,#3B82F6,#6366F1)" }}>
                    <Mail className="w-4 h-4" /> Contact Legal Team <ArrowRight className="w-4 h-4" />
                  </a>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
