
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const researchAreas = [
  {
    title: "Residential Building Analysis",
    description: "Research on energy consumption patterns, thermal performance, and sustainability metrics in German residential buildings.",
    link: "/research#residential",
    image: "/lovable-uploads/67cc93ce-0ba9-4c84-aff1-7cd08726a9b5.png",
    imageAlt: "German residential building with solar panels"
  },
  {
    title: "Commercial Building Efficiency",
    description: "Studies on energy optimization, operational costs, and environmental impact of commercial buildings across Germany.",
    link: "/research#commercial",
    image: "/lovable-uploads/c6986aec-fdd3-4281-831c-f683eb7a8a8c.png",
    imageAlt: "Energy-efficient German home with solar technology"
  },
  {
    title: "Historical Building Adaptation",
    description: "Examination of energy modernization strategies for Germany's historical buildings while preserving architectural integrity.",
    link: "/research#historical"
  }
];

const ResearchSummary = () => {
  return (
    <section className="py-12 md:py-16 bg-urbem-light-gray">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-urbem-blue mb-4">Our Research Focus</h2>
          <p className="text-urbem-gray max-w-2xl mx-auto">
            Comprehensive studies on building energy performance across various German architectural contexts
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {researchAreas.map((area, index) => (
            <Card key={index} className="h-full flex flex-col">
              <CardHeader>
                <CardTitle className="text-urbem-blue">{area.title}</CardTitle>
                <CardDescription className="text-urbem-gray">{area.description}</CardDescription>
              </CardHeader>
              
              {area.image && (
                <CardContent className="flex-grow p-3">
                  <AspectRatio ratio={4/3} className="overflow-hidden rounded-md">
                    <img 
                      src={area.image} 
                      alt={area.imageAlt} 
                      className="object-cover w-full h-full transition-transform hover:scale-105 duration-300"
                    />
                  </AspectRatio>
                </CardContent>
              )}
              
              <CardFooter className="mt-auto">
                <Button asChild variant="ghost" className="text-urbem-blue hover:text-urbem-light-blue">
                  <Link to={area.link} className="flex items-center">
                    Learn more <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResearchSummary;
