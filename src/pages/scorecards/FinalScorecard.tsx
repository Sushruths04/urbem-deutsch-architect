
import { useParams, Navigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Download } from "lucide-react";
import ScorecardBreadcrumbs from "../../components/ScorecardBreadcrumbs";
import StepProgress from "../../components/StepProgress";
import { capitalizeFirstLetter } from "../../utils/helpers";

// Sample data for the scorecard table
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
            {subtypeName} Houses | {regionName} | {settlementName} | {growthName}
          </h1>
          
          <div className="flex justify-end mb-6">
            <Button className="flex items-center gap-2">
              <Download size={16} />
              Download All PDFs
            </Button>
          </div>
          
          <div className="overflow-x-auto">
            <Table className="w-full border-collapse">
              <TableHeader>
                <TableRow>
                  <TableHead>Age Class</TableHead>
                  <TableHead>Adjacency</TableHead>
                  <TableHead>Facade Type</TableHead>
                  <TableHead>Scorecard</TableHead>
                  <TableHead>Raw Data</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {scorecardData.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>{item.ageClass}</TableCell>
                    <TableCell>{item.adjacency}</TableCell>
                    <TableCell>{item.facadeType}</TableCell>
                    <TableCell>
                      {item.pdf && (
                        <Button variant="outline" size="sm" className="flex items-center gap-1">
                          <Download size={14} />
                          PDF
                        </Button>
                      )}
                    </TableCell>
                    <TableCell>
                      {item.csv && (
                        <Button variant="outline" size="sm" className="flex items-center gap-1">
                          <Download size={14} />
                          CSV
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default FinalScorecard;
