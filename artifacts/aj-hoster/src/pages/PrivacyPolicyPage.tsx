import { motion } from "framer-motion";
import { useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Shield, Database, Eye, Globe, Lock, Bell, UserCheck, Mail, ChevronRight } from "lucide-react";

const sections = [
  {
    id: "collect", icon: Database, color: "#38b1ed", title: "Information We Collect",
    content: [
      { h: "Account Information", p: "When you register for an account, we collect your name, email address, phone number, and billing address. This information is required to provide our services and process your orders." },
      { h: "Payment Information", p: "We collect payment card details or bank account information to process transactions. All payment data is encrypted using TLS and processed through PCI-DSS compliant payment processors. We do not store full card numbers on our servers." },
      { h: "Technical Information", p: "We automatically collect IP addresses, browser type, device information, operating system, referring URLs, and pages visited. This data is used to maintain security, prevent fraud, and improve our platform." },
      { h: "Usage Data", p: "We collect data about how you use our services including server resource usage, bandwidth consumption, and feature interaction. This helps us optimize performance and plan infrastructure capacity." },
    ]
  },
  {
    id: "use", icon: Eye, color: "#60A5FA", title: "How We Use Your Information",
    content: [
      { h: "Service Delivery", p: "Your personal information is primarily used to deliver and manage the hosting services you have purchased, process payments, and send service-related communications such as invoices and renewal notices." },
      { h: "Support Communications", p: "We use your contact details to respond to support tickets, live chat conversations and phone calls. Support communications may be recorded for quality assurance purposes." },
      { h: "Security & Fraud Prevention", p: "Technical and account data is analysed to detect and prevent unauthorized access, fraud, abuse, and security threats to our infrastructure and your account." },
      { h: "Service Improvement", p: "Aggregated, anonymised usage data is used to improve our services, infrastructure and customer experience. This data cannot be linked back to individual users." },
    ]
  },
  {
    id: "sharing", icon: Globe, color: "#A78BFA", title: "Information Sharing",
    content: [
      { h: "We Never Sell Your Data", p: "Ajhoster does not sell, rent, or trade your personal information to third parties for marketing purposes. Your data is yours." },
      { h: "Service Providers", p: "We share limited data with trusted service providers who assist in operating our business — including payment processors (Stripe), email providers, and infrastructure vendors. All providers are contractually bound to protect your data." },
      { h: "Legal Requirements", p: "We may disclose information when required by law, court order, or government authority, or when we believe disclosure is necessary to protect our rights, your safety, or the safety of others." },
      { h: "Business Transfers", p: "In the event of a merger, acquisition, or sale of assets, customer data may be transferred to the acquiring entity. We will notify users prior to any such transfer." },
    ]
  },
  {
    id: "cookies", icon: Bell, color: "#F59E0B", title: "Cookies & Tracking",
    content: [
      { h: "Essential Cookies", p: "We use essential cookies to maintain your login session, remember your preferences, and ensure the security of your account. These cookies are required for the website to function and cannot be disabled." },
      { h: "Analytics Cookies", p: "With your consent, we use analytics tools (such as Google Analytics) to understand how visitors use our website. This data is anonymised and used only to improve user experience." },
      { h: "Managing Cookies", p: "You can control cookie settings through your browser. Note that disabling cookies may affect the functionality of our website and client portal." },
    ]
  },
  {
    id: "security", icon: Lock, color: "#34D399", title: "Data Security",
    content: [
      { h: "Technical Safeguards", p: "All data is transmitted using TLS 1.3 encryption. Our servers are protected by enterprise firewalls, intrusion detection systems, and are located in ISO 27001-certified data centers." },
      { h: "Access Controls", p: "Access to personal data is restricted to authorised personnel on a need-to-know basis. All access is logged, monitored, and subject to regular audit." },
      { h: "Incident Response", p: "In the event of a data breach that affects your rights and freedoms, we will notify you and the relevant supervisory authority within 72 hours, as required by applicable law." },
    ]
  },
  {
    id: "rights", icon: UserCheck, color: "#F87171", title: "Your Rights",
    content: [
      { h: "Right to Access", p: "You have the right to request a copy of all personal data we hold about you. We will provide this within 30 days of your verified request." },
      { h: "Right to Correction", p: "If your personal data is inaccurate or incomplete, you have the right to request correction at any time through your client area or by contacting support." },
      { h: "Right to Deletion", p: "You may request deletion of your personal data ('right to be forgotten'). We will comply unless retention is required by law or for legitimate business purposes such as fraud prevention." },
      { h: "Right to Object", p: "You may object to processing of your personal data for direct marketing at any time. To opt out, click 'unsubscribe' in any marketing email or contact us directly." },
    ]
  },
  {
    id: "retention", icon: Database, color: "#60A5FA", title: "Data Retention",
    content: [
      { h: "Account Data", p: "We retain your account information for the duration of your account plus 3 years after termination, as required for tax and legal compliance." },
      { h: "Billing Records", p: "Payment records and invoices are retained for 7 years in accordance with Pakistani tax law and international accounting standards." },
      { h: "Support Records", p: "Support tickets and communications are retained for 2 years to maintain continuity of service and for quality assurance purposes." },
    ]
  },
  {
    id: "contact", icon: Mail, color: "#38b1ed", title: "Contact & Updates",
    content: [
      { h: "Privacy Inquiries", p: "For any privacy-related questions, requests to exercise your rights, or concerns about our data practices, please contact: privacy@ajhoster.com or submit a support ticket through your client area." },
      { h: "Policy Updates", p: "We may update this Privacy Policy from time to time. We will notify you of significant changes by email and by posting a notice on our website at least 30 days before the changes take effect." },
      { h: "Governing Law", p: "This Privacy Policy is governed by the laws of Pakistan. Any disputes relating to this policy shall be subject to the exclusive jurisdiction of the courts of Karachi, Pakistan." },
    ]
  },
];

function PolicySection({ section, isActive }: { section: typeof sections[0]; isActive: boolean }) {
  return (
    <motion.div id={section.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl border border-white/6 overflow-hidden" style={{ background: "rgba(13,21,38,0.6)" }}>
      <div className="flex items-center gap-3 p-5 border-b border-white/5" style={{ borderLeftColor: isActive ? section.color : "transparent", borderLeftWidth: 3 }}>
        <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${section.color}15`, border: `1px solid ${section.color}25` }}>
          <section.icon className="w-4.5 h-4.5" style={{ color: section.color }} />
        </div>
        <h2 className="text-base font-bold text-white">{section.title}</h2>
      </div>
      <div className="p-5 space-y-4">
        {section.content.map((item, i) => (
          <div key={i}>
            <h3 className="text-sm font-bold text-white mb-1.5">{item.h}</h3>
            <p className="text-sm text-[#64748B] leading-relaxed">{item.p}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function PrivacyPolicyPage() {
  const [active, setActive] = useState("collect");

  return (
    <div className="min-h-screen bg-[#080E1B] flex flex-col font-sans">
      <TopBar /><Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="pt-36 pb-14 bg-[#080E1B] relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[250px] opacity-8 rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse,#38b1ed 0%,transparent 70%)", filter: "blur(80px)" }} />
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#38b1ed]/10 border border-[#38b1ed]/20 text-[#38b1ed] text-xs font-bold uppercase tracking-widest mb-6">
              <Shield className="w-3 h-3" /> Last Updated: March 2025
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-display font-black text-white mb-4">
              Privacy <span className="text-gradient">Policy</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-[#94A3B8] text-sm leading-relaxed">
              Your privacy matters to us. This policy explains exactly what data we collect, why we collect it, and how we protect it. We don't sell your data. Ever.
            </motion.p>
          </div>
        </section>

        {/* Content */}
        <section className="pb-20 bg-[#080E1B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-4 gap-8">
              {/* Sticky TOC */}
              <div className="hidden lg:block">
                <div className="sticky top-28 rounded-2xl border border-white/7 p-4" style={{ background: "rgba(13,21,38,0.7)" }}>
                  <div className="text-xs font-bold text-[#475569] uppercase tracking-wider mb-4">Contents</div>
                  <nav className="space-y-1">
                    {sections.map((s) => (
                      <button key={s.id} onClick={() => { setActive(s.id); document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-xs font-medium transition-all"
                        style={active === s.id ? { background: `${s.color}12`, color: s.color } : { color: "#64748B" }}>
                        <s.icon className="w-3.5 h-3.5 shrink-0" />
                        {s.title}
                        {active === s.id && <ChevronRight className="w-3 h-3 ml-auto" />}
                      </button>
                    ))}
                  </nav>
                </div>
              </div>
              {/* Sections */}
              <div className="lg:col-span-3 space-y-5">
                {sections.map((s) => <PolicySection key={s.id} section={s} isActive={active === s.id} />)}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
