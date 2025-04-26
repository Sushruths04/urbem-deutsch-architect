
import { useParams, Navigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScorecardCard from "../../components/ScorecardCard";
import ScorecardBreadcrumbs from "../../components/ScorecardBreadcrumbs";
import StepProgress from "../../components/StepProgress";
import { buildingTypeImages, buildingSubtypeImages } from "../../utils/buildingImages";
import { capitalizeFirstLetter } from "../../utils/helpers";

// Define the types and their subtypes
const buildingTypes: Record<string, {title: string; subtypes: {id: string; title: string}[]}> = {
  residential: {
    title: "Residential Buildings",
    subtypes: [
      {
        id: "single-family",
        title: "Single-Family Houses",
      },
      {
        id: "multi-family",
        title: "Multi-Family Houses",
      },
      {
        id: "apartment-blocks",
        title: "Apartment Blocks",
      }
    ]
  },
  "non-residential": {
    title: "Non-Residential Buildings",
    subtypes: [
      {
        id: "office",
        title: "Office Buildings",
      },
      {
        id: "commercial",
        title: "Commercial Buildings",
      },
      {
        id: "industrial",
        title: "Industrial Buildings",
      }
    ]
  }
};

const BuildingType = () => {
  const { type } = useParams<{ type: string }>();
  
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
                imageSrc={buildingSubtypeImages[subtype.id]}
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
