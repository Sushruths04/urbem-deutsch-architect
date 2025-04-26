
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { getPdfFileName } from "../../utils/buildingImages";

interface DownloadAllButtonProps {
  scorecardData: Array<{
    ageClass: string;
    adjacency: string;
    pdf: boolean;
  }>;
  type: string;
  subtype: string;
  region: string;
  settlement?: string;
  growth?: string;
}

export const DownloadAllButton = ({
  scorecardData,
  type,
  subtype,
  region,
  settlement,
  growth
}: DownloadAllButtonProps) => {
  const handleDownloadAll = () => {
    scorecardData.forEach((item) => {
      if (item.pdf) {
        const pdfFileName = getPdfFileName({
          type,
          subtype,
          region,
          settlement,
          growth,
          year: item.ageClass,
          adjacency: item.adjacency.toLowerCase()
        });
        
        const link = document.createElement('a');
        link.href = `/lovable-uploads/${pdfFileName}`;
        link.download = pdfFileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    });
  };

  return (
    <Button 
      variant="default"
      className="flex items-center gap-2"
      onClick={handleDownloadAll}
    >
      <Download size={16} />
      Download All PDFs
    </Button>
  );
};
