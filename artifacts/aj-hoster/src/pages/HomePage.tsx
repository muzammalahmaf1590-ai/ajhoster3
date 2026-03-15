import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/home/HeroSection";
import { TechStack } from "@/components/home/TechStack";
import { HostingPlans } from "@/components/home/HostingPlans";
import { DomainSearch } from "@/components/home/DomainSearch";
import { Features } from "@/components/home/Features";
import { CompareHosting } from "@/components/home/CompareHosting";
import { TechSpecs } from "@/components/home/TechSpecs";
import { MigrateSection } from "@/components/home/MigrateSection";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaSection } from "@/components/home/CtaSection";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#080E1B] flex flex-col font-sans">
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <DomainSearch />
        <TechStack />
        <HostingPlans />
        <Features />
        <CompareHosting />
        <TechSpecs />
        <MigrateSection />
        <Testimonials />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
