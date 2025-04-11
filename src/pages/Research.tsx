
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const Research = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <div className="bg-urbem-blue text-white py-12 md:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Research</h1>
            <p className="text-lg opacity-90 max-w-3xl">
              Exploring energy efficiency and sustainability in German building architecture through data-driven analysis and modeling
            </p>
          </div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 py-12">
          <section id="residential" className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-urbem-blue mb-6">Residential Building Analysis</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-urbem-gray mb-4">
                  Our residential building research focuses on analyzing energy consumption patterns, thermal performance, and sustainability metrics across Germany's diverse housing stock. From single-family homes to multi-unit apartment buildings, we examine how architectural design, construction materials, and regional factors influence energy efficiency.
                </p>
                <p className="text-urbem-gray mb-4">
                  Key research questions include:
                </p>
                <ul className="list-disc pl-6 text-urbem-gray mb-4">
                  <li>How do different construction periods impact energy performance in German homes?</li>
                  <li>What are the most effective retrofit strategies for improving energy efficiency in existing residential buildings?</li>
                  <li>How do occupant behaviors influence actual energy consumption in residential settings?</li>
                </ul>
                <p className="text-urbem-gray">
                  This research area will be expanded with detailed German residential building data and analysis in the next phase of our project.
                </p>
              </div>
              <div className="space-y-6">
                <div className="bg-urbem-light-gray p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-urbem-blue mb-4">Research Highlights</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-urbem-blue">Building Typology Classification</h4>
                      <p className="text-sm text-urbem-gray">Classification system for German residential buildings based on architectural characteristics and energy performance.</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-urbem-blue">Regional Energy Consumption Patterns</h4>
                      <p className="text-sm text-urbem-gray">Analysis of how geographic location and climate zones affect residential energy usage across Germany.</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-urbem-blue">Retrofit Impact Assessment</h4>
                      <p className="text-sm text-urbem-gray">Evaluation of energy savings achieved through various renovation measures in different building types.</p>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="overflow-hidden rounded-lg border border-gray-200">
                    <div className="w-full">
                      <AspectRatio ratio={4/3}>
                        <img 
                          src="/lovable-uploads/67cc93ce-0ba9-4c84-aff1-7cd08726a9b5.png" 
                          alt="German residential building with solar panels" 
                          className="object-cover w-full h-full"
                        />
                      </AspectRatio>
                    </div>
                    <div className="p-3 bg-white">
                      <p className="text-sm text-urbem-gray">Modern German residential building with roof-mounted solar thermal collectors</p>
                    </div>
                  </div>
                  
                  <div className="overflow-hidden rounded-lg border border-gray-200">
                    <div className="w-full">
                      <AspectRatio ratio={4/3}>
                        <img 
                          src="/lovable-uploads/c6986aec-fdd3-4281-831c-f683eb7a8a8c.png" 
                          alt="Energy-efficient German home with solar technology" 
                          className="object-cover w-full h-full"
                        />
                      </AspectRatio>
                    </div>
                    <div className="p-3 bg-white">
                      <p className="text-sm text-urbem-gray">Single-family energy-efficient home with integrated solar collection system</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          
          <section id="commercial" className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-urbem-blue mb-6">Commercial Building Efficiency</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="order-2 md:order-1 bg-urbem-light-gray p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-urbem-blue mb-4">Research Highlights</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-urbem-blue">Office Building Energy Optimization</h4>
                    <p className="text-sm text-urbem-gray">Identification of key factors affecting energy consumption in German office buildings.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-urbem-blue">Retail Space Performance</h4>
                    <p className="text-sm text-urbem-gray">Comparative analysis of energy usage in various retail environments across Germany.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-urbem-blue">Industrial Facility Assessment</h4>
                    <p className="text-sm text-urbem-gray">Evaluation of energy-saving potential in manufacturing and industrial buildings.</p>
                  </div>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <p className="text-urbem-gray mb-4">
                  Our commercial building research examines energy optimization, operational costs, and environmental impact of business and institutional structures throughout Germany. This includes office buildings, retail spaces, educational facilities, and industrial complexes.
                </p>
                <p className="text-urbem-gray mb-4">
                  Current research priorities include:
                </p>
                <ul className="list-disc pl-6 text-urbem-gray mb-4">
                  <li>Developing energy benchmarks for different commercial building categories in the German context</li>
                  <li>Analyzing the relationship between building systems integration and overall energy performance</li>
                  <li>Evaluating the cost-effectiveness of advanced energy management systems in commercial settings</li>
                </ul>
                <p className="text-urbem-gray">
                  Detailed findings on German commercial buildings will be incorporated as our research progresses.
                </p>
              </div>
            </div>
          </section>
          
          <section id="historical" className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-urbem-blue mb-6">Historical Building Adaptation</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-urbem-gray mb-4">
                  Our historical building research focuses on energy modernization strategies for Germany's architectural heritage. We investigate how to improve energy efficiency while preserving the cultural and historical value of these structures.
                </p>
                <p className="text-urbem-gray mb-4">
                  Key research challenges include:
                </p>
                <ul className="list-disc pl-6 text-urbem-gray mb-4">
                  <li>Balancing energy performance goals with heritage conservation requirements</li>
                  <li>Developing non-invasive assessment methods for historical structures</li>
                  <li>Identifying compatible materials and technologies for sensitive retrofits</li>
                </ul>
                <p className="text-urbem-gray">
                  This research area will be enhanced with specific case studies from German historical buildings in future updates.
                </p>
              </div>
              <div className="bg-urbem-light-gray p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-urbem-blue mb-4">Research Highlights</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-urbem-blue">Heritage Conservation & Energy Efficiency</h4>
                    <p className="text-sm text-urbem-gray">Framework for evaluating intervention strategies in historically significant buildings.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-urbem-blue">Period-Specific Assessment Methods</h4>
                    <p className="text-sm text-urbem-gray">Customized energy analysis approaches for buildings from different historical periods.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-urbem-blue">Traditional Construction Techniques</h4>
                    <p className="text-sm text-urbem-gray">Study of energy implications of traditional German building methods and materials.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Research;
