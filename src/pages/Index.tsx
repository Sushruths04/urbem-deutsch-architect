
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ResearchSummary from "@/components/ResearchSummary";
import MethodologyOverview from "@/components/MethodologyOverview";
import CallToAction from "@/components/CallToAction";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <div className="py-10 md:py-16 container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-urbem-blue mb-6">About the Initiative</h2>
            <p className="text-urbem-gray mb-6">
              The German Building Research Initiative (GBRI) is dedicated to advancing our understanding of energy consumption, efficiency, and sustainability in German building stock. Our research spans residential homes, commercial spaces, and historical structures across diverse regions of Germany.
            </p>
            <p className="text-urbem-gray">
              Through rigorous data collection, modeling, and analysis, we aim to provide valuable insights that can inform policy decisions, architectural innovations, and retrofit strategies to create a more sustainable built environment for Germany's future.
            </p>
          </div>
        </div>
        <ResearchSummary />
        <MethodologyOverview />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
