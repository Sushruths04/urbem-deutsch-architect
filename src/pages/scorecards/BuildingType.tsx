
import { useParams, Navigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScorecardCard from "../../components/ScorecardCard";
import ScorecardBreadcrumbs from "../../components/ScorecardBreadcrumbs";
import StepProgress from "../../components/StepProgress";
import { capitalizeFirstLetter } from "../../utils/helpers";

// Define the types and their subtypes
const buildingTypes: Record<string, {title: string; subtypes: {id: string; title: string; image: string}[]}> = {
  residential: {
    title: "Residential Buildings",
    subtypes: [
      {
        id: "single-family",
        title: "Single-Family Houses",
        image: "/lovable-uploads/efcd7f47-016c-4a5a-bb38-be0224e09fec.png"
      },
      {
        id: "multi-family",
        title: "Multi-Family Houses",
        image: "/lovable-uploads/ed607513-cf8f-4d79-90da-54d258185806.png"
      },
      {
        id: "apartment-blocks",
        title: "Apartment Blocks",
        image: "/lovable-uploads/2d4241a1-cfac-475f-8c59-968d016fcdb4.png"
      }
    ]
  },
  "non-residential": {
    title: "Non-Residential Buildings",
    subtypes: [
      {
        id: "office",
        title: "Office Buildings",
        image: "/lovable-uploads/72057fdf-6f2e-4bd8-93aa-2e4f67860003.png"
      },
      {
        id: "commercial",
        title: "Commercial Buildings",
        image: "/lovable-uploads/7ca312a9-7939-4d6c-93a7-1132293f5e84.png"
      },
      {
        id: "industrial",
        title: "Industrial Buildings",
        image: "/lovable-uploads/72057fdf-6f2e-4bd8-93aa-2e4f67860003.png"
      }
    ]
  }
};

const BuildingType = () => {
  const { type } = useParams<{ type: string }>();
  
  // Check if the type exists in our defined building types
  if (!type || !buildingTypes[type]) {
    return <Navigate to="/scorecards" replace />;
  }
  
  const buildingType = buildingTypes[type];
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 md:px-6">
          <ScorecardBreadcrumbs />
          <StepProgress />
          
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
            {buildingType.title}
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {buildingType.subtypes.map((subtype) => (
              <ScorecardCard
                key={subtype.id}
                title={subtype.title}
                imageSrc={subtype.image}
                imageAlt={`${subtype.title} image`}
                link={`/scorecards/${type}/${subtype.id}`}
              />
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default BuildingType;
