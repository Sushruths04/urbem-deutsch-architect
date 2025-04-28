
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
        <div className="bg-gray-50 py-12 border-t">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <img 
                src="/lovable-uploads/e7b2bbf2-0ad4-4dcc-960c-c30c52731286.png" 
                alt="E3D RWTH Aachen University Logo" 
                className="h-20 md:h-24"
              />
              <div className="text-center md:text-left">
                <h1 className="text-2xl md:text-3xl font-bold text-urbem-blue mb-3">
                  HUB4LCA
                </h1>
                <p className="text-lg text-urbem-gray mb-2">
                  Heuristic Urban Building Modelling for Life Cycle Assessments project
                </p>
                <p className="text-sm text-urbem-gray">
                  Foundation Number: [Please provide foundation number]
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
