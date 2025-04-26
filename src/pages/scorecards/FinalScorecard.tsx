import { useParams, Navigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScorecardBreadcrumbs from "../../components/ScorecardBreadcrumbs";
import StepProgress from "../../components/StepProgress";
import { capitalizeFirstLetter } from "../../utils/helpers";
import { ScorecardTable } from "../../components/scorecard/ScorecardTable";
import { DownloadAllButton } from "../../components/scorecard/DownloadAllButton";

// Sample data structure for the scorecard table
const scorecardData = [
  { 
    ageClass: "-1918", 
    adjacency: "Detached", 
    facadeType: "Traditional",
    pdf: true, 
    csv: true 
  },
  { 
    ageClass: "-1918", 
    adjacency: "Semi-Detached", 
    facadeType: "Traditional",
    pdf: true, 
    csv: false 
  },
  { 
    ageClass: "-1918", 
    adjacency: "Terraced", 
    facadeType: "Traditional",
    pdf: true, 
    csv: true 
  },
  { 
    ageClass: "1919-1948", 
    adjacency: "Detached", 
    facadeType: "Traditional",
    pdf: true, 
    csv: true 
  },
  { 
    ageClass: "1919-1948", 
    adjacency: "Semi-Detached", 
    facadeType: "Modern",
    pdf: true, 
    csv: true 
  },
  { 
    ageClass: "1919-1948", 
    adjacency: "Terraced", 
    facadeType: "Modern",
    pdf: true, 
    csv: false 
  },
  { 
    ageClass: "1949-1957", 
    adjacency: "Detached", 
    facadeType: "Modern",
    pdf: true, 
    csv: true 
  }
];

// Map of valid growth types
const validGrowth = ["growing", "stagnant"];

const FinalScorecard = () => {
  const { type, subtype, region, settlement, growth } = useParams<{ 
    type: string; 
    subtype: string;
    region: string;
    settlement: string;
    growth: string;
  }>();
  
  // Check if this is a valid path
  if (!growth || !validGrowth.includes(growth)) {
    return <Navigate to="/scorecards" replace />;
  }
  
  // Format for display
  const regionName = capitalizeFirstLetter(region || "");
  const subtypeName = subtype?.split('-').map(capitalizeFirstLetter).join('-');
  const settlementName = capitalizeFirstLetter(settlement || "");
  const growthName = capitalizeFirstLetter(growth);
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 md:px-6">
          <ScorecardBreadcrumbs />
          <StepProgress />
          
          <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">
            {subtypeName} | {regionName} | {settlementName} | {growthName}
          </h1>
          
          <div className="flex justify-end mb-6">
            <DownloadAllButton
              scorecardData={scorecardData}
              type={type || ""}
              subtype={subtype || ""}
              region={region || ""}
              settlement={settlement}
              growth={growth}
            />
          </div>
          
          <div className="overflow-x-auto">
            <ScorecardTable
              scorecardData={scorecardData}
              type={type || ""}
              subtype={subtype || ""}
              region={region || ""}
              settlement={settlement}
              growth={growth}
            />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default FinalScorecard;
