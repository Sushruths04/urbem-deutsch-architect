
import { useParams, Navigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScorecardCard from "../../components/ScorecardCard";
import ScorecardBreadcrumbs from "../../components/ScorecardBreadcrumbs";
import StepProgress from "../../components/StepProgress";
import { capitalizeFirstLetter } from "../../utils/helpers";

// Define municipality growth types
const growthTypes = [
  {
    id: "growing",
    title: "Growing Municipality",
    description: "Municipalities have been seeing net population increases over the past years.",
    image: "/lovable-uploads/ed607513-cf8f-4d79-90da-54d258185806.png"
  },
  {
    id: "stagnant",
    title: "Stagnant Municipality",
    description: "Municipalities have not been seeing net population increases over the past years.",
    image: "/lovable-uploads/2d4241a1-cfac-475f-8c59-968d016fcdb4.png"
  }
];

// Map of valid settlement types
const validSettlements = ["rural", "urban"];

const BuildingSettlement = () => {
  const { type, subtype, region, settlement } = useParams<{ 
    type: string; 
    subtype: string;
    region: string;
    settlement: string;
  }>();
  
  // Check if this is a valid path
  if (!settlement || !validSettlements.includes(settlement)) {
    return <Navigate to="/scorecards" replace />;
  }
  
  // Format for display
  const regionName = capitalizeFirstLetter(region || "");
  const subtypeName = subtype?.split('-').map(capitalizeFirstLetter).join('-');
  const settlementName = capitalizeFirstLetter(settlement);
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 md:px-6">
          <ScorecardBreadcrumbs />
          <StepProgress />
          
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
            {subtypeName} Houses | {regionName} | {settlementName}
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {growthTypes.map((growthType) => (
              <div key={growthType.id} className="flex flex-col">
                <ScorecardCard
                  title={growthType.title}
                  imageSrc={growthType.image}
                  imageAlt={`${growthType.title} image`}
                  link={`/scorecards/${type}/${subtype}/${region}/${settlement}/${growthType.id}`}
                  description={growthType.description}
                />
              </div>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default BuildingSettlement;
