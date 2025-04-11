
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const publications = [
  {
    title: "Energy Performance Analysis of Residential Buildings in Bavaria: A Case Study",
    authors: "Schmidt, M., Mueller, H., & Weber, K.",
    year: "2023",
    journal: "Journal of Building Physics",
    abstract: "This study examines the energy performance of single-family homes constructed between 1950-2000 in Bavaria, analyzing the impact of regional construction practices on thermal efficiency and energy consumption patterns."
  },
  {
    title: "Comparative Assessment of Energy Retrofit Strategies for German Commercial Buildings",
    authors: "Fischer, A., Klein, P., & Bauer, S.",
    year: "2022",
    journal: "Energy and Buildings",
    abstract: "A comprehensive analysis of retrofit strategies for commercial buildings in Germany, evaluating cost-effectiveness and energy savings potential across different building types and age categories."
  },
  {
    title: "Balancing Heritage Preservation and Energy Efficiency in Historic German Buildings",
    authors: "Wagner, T., Hoffmann, L., & Schulz, E.",
    year: "2022",
    journal: "Journal of Architectural Conservation",
    abstract: "This research presents a framework for assessing intervention strategies in historically significant buildings that balance energy performance improvements with heritage conservation requirements."
  },
  {
    title: "Impact of Occupant Behavior on Residential Energy Consumption in German Multi-family Buildings",
    authors: "Neumann, C., Richter, J., & Krause, M.",
    year: "2021",
    journal: "Building and Environment",
    abstract: "An investigation into how occupant behaviors influence actual energy consumption in residential settings, based on data collected from multi-family buildings across major German cities."
  },
  {
    title: "Regional Variation in Building Energy Performance Standards: A German Perspective",
    authors: "Becker, R., Schuster, H., & Meyer, L.",
    year: "2021",
    journal: "Energy Policy",
    abstract: "This study analyzes the regional variations in building energy performance standards across German federal states and their implications for national energy efficiency goals."
  }
];

const Publications = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <div className="bg-urbem-blue text-white py-12 md:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Publications</h1>
            <p className="text-lg opacity-90 max-w-3xl">
              Our research findings and contributions to building energy performance knowledge
            </p>
          </div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <p className="text-urbem-gray">
                The following publications represent our research team's contributions to the field of building energy analysis. As our German buildings research progresses, this section will be updated with new findings and papers.
              </p>
            </div>
            
            <div className="space-y-6">
              {publications.map((pub, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-urbem-blue">{pub.title}</CardTitle>
                    <CardDescription>
                      <span className="font-medium">{pub.authors}</span> ({pub.year}) • {pub.journal}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-urbem-gray mb-4">{pub.abstract}</p>
                    <Button variant="outline" className="text-urbem-blue border-urbem-blue hover:bg-urbem-blue hover:text-white">
                      <ExternalLink className="mr-2 h-4 w-4" /> View Publication
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Publications;
