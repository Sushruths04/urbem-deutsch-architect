
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <div className="bg-gradient-to-br from-urbem-blue to-urbem-light-blue text-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            German Building Research Initiative
          </h1>
          <p className="text-lg md:text-xl opacity-90 mb-8">
            Pioneering research on energy efficiency and sustainability in German residential and non-residential buildings
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-white text-urbem-blue hover:bg-gray-100">
              <Link to="/research">Explore Research</Link>
            </Button>
            <Button asChild variant="outline" className="border-white text-white hover:bg-white/10">
              <Link to="/methodology">Our Methodology</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
