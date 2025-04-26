
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { getPdfFileName } from "../../utils/buildingImages";

interface ScorecardTableProps {
  scorecardData: Array<{
    ageClass: string;
    adjacency: string;
    facadeType: string;
    pdf: boolean;
    csv: boolean;
  }>;
  type: string;
  subtype: string;
  region: string;
  settlement?: string;
  growth?: string;
}

export const ScorecardTable = ({
  scorecardData,
  type,
  subtype,
  region,
  settlement,
  growth
}: ScorecardTableProps) => {
  return (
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
        {scorecardData.map((item, index) => {
          const pdfFileName = getPdfFileName({
            type,
            subtype,
            region,
            settlement,
            growth,
            year: item.ageClass,
            adjacency: item.adjacency.toLowerCase()
          });
          
          return (
            <TableRow key={index}>
              <TableCell>{item.ageClass}</TableCell>
              <TableCell>{item.adjacency}</TableCell>
              <TableCell>{item.facadeType}</TableCell>
              <TableCell>
                {item.pdf && pdfFileName && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    asChild
                  >
                    <a 
                      href={`/lovable-uploads/${pdfFileName}`}
                      download
                      className="flex items-center gap-1"
                    >
                      <Download size={14} />
                      PDF
                    </a>
                  </Button>
                )}
              </TableCell>
              <TableCell>
                {item.csv && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    asChild
                  >
                    <a 
                      href={`/lovable-uploads/${pdfFileName.replace('.pdf', '.csv')}`}
                      download
                      className="flex items-center gap-1"
                    >
                      <Download size={14} />
                      CSV
                    </a>
                  </Button>
                )}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};
