
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScorecardCard from "../components/ScorecardCard";
import StepProgress from "../components/StepProgress";

const Scorecards = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 md:px-6">
          <StepProgress />
          
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-6">Scorecards</h1>
          
          <p className="text-urbem-gray text-center max-w-3xl mx-auto mb-12">
            Explore building archetypes through an interactive filter system. Each archetype comes with a scorecard 
            (PDF) and a raw dataset (CSV). You may navigate to your building of choice below.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <ScorecardCard
              title="Residential"
              imageSrc="/lovable-uploads/33f08614-648a-4a0a-a315-fdbbc59fd129.png"
              imageAlt="German residential buildings"
              link="/scorecards/residential"
            />
            
            <ScorecardCard
              title="Non-Residential"
              imageSrc="/lovable-uploads/72057fdf-6f2e-4bd8-93aa-2e4f67860003.png"
              imageAlt="German non-residential buildings"
              link="/scorecards/non-residential"
            />
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-sm text-urbem-gray">
              You can also go to the <a href="#" className="text-urbem-blue hover:underline">full download list of all archetypes</a>.
            </p>
            
            <p className="text-sm text-urbem-gray mt-4">
              Check out <a href="/publications" className="text-urbem-blue hover:underline">this publication</a> if you 
              wish to find out more about the archetype generation process.
            </p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Scorecards;
