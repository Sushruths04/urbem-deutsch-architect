
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";

interface ScorecardCardProps {
  title: string;
  imageSrc: string;
  imageAlt: string;
  link: string;
  description?: string;
}

const ScorecardCard = ({ title, imageSrc, imageAlt, link, description }: ScorecardCardProps) => {
  return (
    <Link to={link} className="block">
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <AspectRatio ratio={4/3}>
          <img src={imageSrc} alt={imageAlt} className="object-cover w-full h-full" />
        </AspectRatio>
        <CardContent className="p-4">
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
          {description && <p className="text-urbem-gray text-sm">{description}</p>}
        </CardContent>
      </Card>
    </Link>
  );
};

export default ScorecardCard;
