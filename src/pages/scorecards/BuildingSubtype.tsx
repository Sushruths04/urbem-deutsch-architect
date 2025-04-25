import { useParams, Navigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScorecardCard from "../../components/ScorecardCard";
import ScorecardBreadcrumbs from "../../components/ScorecardBreadcrumbs";
import StepProgress from "../../components/StepProgress";

// Define regions with their data
const regions = [
  {
    id: "north",
    title: "North",
    image: "/lovable-uploads/33f08614-648a-4a0a-a315-fdbbc59fd129.png", // Placeholder
    map: true
  },
  {
    id: "south",
    title: "South",
    image: "/lovable-uploads/33f08614-648a-4a0a-a315-fdbbc59fd129.png", // Placeholder
    map: true
  },
  {
    id: "east",
    title: "East",
    image: "/lovable-uploads/33f08614-648a-4a0a-a315-fdbbc59fd129.png", // Placeholder
    map: true
  }
];

// Map of valid building types and subtypes
const validPaths: Record<string, string[]> = {
  'residential': ['single-family', 'multi-family', 'apartment-blocks'],
  'non-residential': ['office', 'commercial', 'industrial']
};

const BuildingSubtype = () => {
  const { type, subtype } = useParams<{ type: string; subtype: string }>();
  
  // Check if this is apartment blocks - if so, skip settlement/growth steps
  const isApartmentBlocks = type === 'residential' && subtype === 'apartment-blocks';
  
  // Check if this is a valid path
  if (!type || !subtype || !validPaths[type] || !validPaths[type].includes(subtype)) {
    return <Navigate to="/scorecards" replace />;
  }
  
  // Format the title
  const subtypeTitle = subtype.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('-');
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 md:px-6">
          <ScorecardBreadcrumbs />
          <StepProgress />
          
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
            {subtypeTitle} Houses
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {regions.map((region) => (
              <ScorecardCard
                key={region.id}
                title={region.title}
                imageSrc={region.image}
                imageAlt={`${region.title} region map`}
                // Use different link format for apartment blocks
                link={isApartmentBlocks 
                  ? `/scorecards/${type}/${subtype}/${region.id}`
                  : `/scorecards/${type}/${subtype}/${region.id}`}
              />
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default BuildingSubtype;
