
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ResearchSummary from "@/components/ResearchSummary";
import MethodologyOverview from "@/components/MethodologyOverview";
import CallToAction from "@/components/CallToAction";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        
        {/* About section with green theme */}
        <div className="py-12 md:py-16 bg-green-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-6">
                About the Initiative
              </h2>
              <div className="space-y-6 text-sage-700 leading-relaxed">
                <p className="text-lg">
                  The HUB4LCA project is dedicated to advancing our understanding of energy consumption, 
                  efficiency, and sustainability in German building stock through heuristic urban building 
                  modelling approaches.
                </p>
                <p>
                  Our research spans residential homes, commercial spaces, and historical structures across 
                  diverse regions of Germany, providing comprehensive life cycle assessment data and methodologies.
                </p>
                <p>
                  Through rigorous data collection, modeling, and analysis, we aim to provide valuable insights 
                  that can inform policy decisions, architectural innovations, and retrofit strategies to create 
                  a more sustainable built environment for Germany's future.
                </p>
              </div>
            </div>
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
