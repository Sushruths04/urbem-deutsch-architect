
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

const researchAreas = [
  {
    title: "Residential Building Analysis",
    description: "Research on energy consumption patterns, thermal performance, and sustainability metrics in German residential buildings.",
    link: "/research#residential"
  },
  {
    title: "Commercial Building Efficiency",
    description: "Studies on energy optimization, operational costs, and environmental impact of commercial buildings across Germany.",
    link: "/research#commercial"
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
