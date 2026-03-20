import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Hero from "@/components/sections/Hero";
import Metrics from "@/components/sections/Metrics";
import Companies from "@/components/sections/Companies";
import AISystem from "@/components/sections/AISystem";
import ClientApp from "@/components/sections/ClientApp";
import ProviderApp from "@/components/sections/ProviderApp";
import Dashboard from "@/components/sections/Dashboard";
import Comments from "@/components/sections/Comments";
import Ranking from "@/components/sections/Ranking";
import CTAFinal from "@/components/sections/CTAFinal";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-text-base">
      <Navbar />
      <main>
        <Hero />
        <Metrics />
        <Companies />
        <AISystem />
        <ClientApp />
        <ProviderApp />
        <Dashboard />
        <Comments />
        <Ranking />
        <CTAFinal />
      </main>
      <Footer />
    </div>
  );
}
