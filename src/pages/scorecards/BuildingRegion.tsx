
import { useParams, Navigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScorecardCard from "../../components/ScorecardCard";
import ScorecardBreadcrumbs from "../../components/ScorecardBreadcrumbs";
import StepProgress from "../../components/StepProgress";
import { capitalizeFirstLetter } from "../../utils/helpers";

// Define settlement types 
const settlements = [
  {
    id: "rural",
    title: "Rural",
    description: "Comprises all municipalities with no more than 50,000 inhabitants.",
    image: "/lovable-uploads/efcd7f47-016c-4a5a-bb38-be0224e09fec.png"
  },
  {
    id: "urban",
    title: "Urban",
    description: "Comprises all municipalities with more than 50,000 inhabitants.",
    image: "/lovable-uploads/7ca312a9-7939-4d6c-93a7-1132293f5e84.png"
  }
];

// Map of valid regions
const validRegions = ["north", "south", "east"];

const BuildingRegion = () => {
  const { type, subtype, region } = useParams<{ 
    type: string; 
    subtype: string;
    region: string;
  }>();
  
  // Check if this is a valid path
  if (!region || !validRegions.includes(region)) {
    return <Navigate to="/scorecards" replace />;
  }
  
  // Format for display
  const regionName = capitalizeFirstLetter(region);
  const subtypeName = subtype?.split('-').map(capitalizeFirstLetter).join('-');
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 md:px-6">
          <ScorecardBreadcrumbs />
          <StepProgress />
          
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
            {subtypeName} Houses | {regionName}
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {settlements.map((settlement) => (
              <div key={settlement.id} className="flex flex-col">
                <ScorecardCard
                  title={settlement.title}
                  imageSrc={settlement.image}
                  imageAlt={`${settlement.title} settlement type`}
                  link={`/scorecards/${type}/${subtype}/${region}/${settlement.id}`}
                  description={settlement.description}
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

export default BuildingRegion;
