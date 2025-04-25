
import { useParams } from 'react-router-dom'; // Import router hooks for getting URL parameters
import Navbar from "../../components/Navbar"; // Import navigation component
import Footer from "../../components/Footer"; // Import footer component
import { Button } from "@/components/ui/button"; // Import UI button component
import { Download } from "lucide-react"; // Import download icon
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell
} from "@/components/ui/table"; // Import table components
import ScorecardBreadcrumbs from "../../components/ScorecardBreadcrumbs"; // Import breadcrumb navigation
import StepProgress from "../../components/StepProgress"; // Import progress indicator

// Define the data structure for each scorecard entry
interface ScorecardEntry {
  ageClass: string;        // The age class of the building (e.g., "1918")
  adjacency: string;       // Building adjacency type (e.g., "Detached")
  facadeType: string;      // Type of facade (e.g., "Traditional")
  fileName: string;        // Base filename for both PDF and CSV (e.g., "north_1918_detached")
  displayName: string;     // Human-readable name for the download (e.g., "North 1918 Detached Building")
}

// Sample data array - can be expanded or loaded from backend
const scorecardData: ScorecardEntry[] = [
  {
    ageClass: "-1918",
    adjacency: "Detached",
    facadeType: "Traditional",
    fileName: "north_1918_detached",
    displayName: "North 1918 Detached Building"
  },
  {
    ageClass: "1919-1948",
    adjacency: "Semi-Detached",
    facadeType: "Modern",
    fileName: "north_1919_semi",
    displayName: "North 1919-1948 Semi-Detached"
  }
  // Add more entries as needed
];

// Function to get the region image path
const getRegionImage = (region: string): string => {
  const regionMap = {
    north: "/lovable-uploads/33f08614-648a-4a0a-a315-fdbbc59fd129.png",
    south: "/lovable-uploads/72057fdf-6f2e-4bd8-93aa-2e4f67860003.png",
    east: "/lovable-uploads/7ca312a9-7939-4d6c-93a7-1132293f5e84.png"
  };
  return regionMap[region as keyof typeof regionMap] || "";
};

const ApartmentBlockList = () => {
  // Get the region parameter from the URL
  const { region } = useParams<{ region: string }>();
  
  // Get the appropriate region image
  const regionImage = region ? getRegionImage(region) : "";
  
  // Format the region name for display (capitalize first letter)
  const regionDisplay = region ? region.charAt(0).toUpperCase() + region.slice(1) : "";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 md:px-6">
          {/* Navigation aids */}
          <ScorecardBreadcrumbs />
          <StepProgress />
          
          {/* Page title */}
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-8">
            Apartment Blocks | {regionDisplay} Region
          </h1>
          
          {/* Region image */}
          {regionImage && (
            <img 
              src={regionImage} 
              alt={`${regionDisplay} Region`} 
              className="w-full max-w-3xl mx-auto mb-8 rounded-lg shadow-lg"
            />
          )}
          
          {/* Download all PDFs button */}
          <div className="flex justify-end mb-6">
            <Button className="flex items-center gap-2">
              <Download size={16} />
              Download All PDFs
            </Button>
          </div>
          
          {/* Scorecards table */}
          <div className="overflow-x-auto">
            <Table>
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
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex items-center gap-1"
                        asChild
                      >
                        <a 
                          href={`/downloads/${item.fileName}.pdf`}
                          download
                          title={`Download ${item.displayName} PDF`}
                        >
                          <Download size={14} />
                          PDF
                        </a>
                      </Button>
                    </TableCell>
                    <TableCell>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex items-center gap-1"
                        asChild
                      >
                        <a 
                          href={`/downloads/${item.fileName}.csv`}
                          download
                          title={`Download ${item.displayName} CSV`}
                        >
                          <Download size={14} />
                          CSV
                        </a>
                      </Button>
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

export default ApartmentBlockList;
