
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const HeroSection = () => {
  return (
    <div className="bg-gradient-to-br from-urbem-blue to-urbem-light-blue text-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="max-w-2xl lg:w-1/2 text-center lg:text-left">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              German Building Research Initiative
            </h1>
            <p className="text-lg md:text-xl opacity-90 mb-8">
              Pioneering research on energy efficiency and sustainability in German residential and non-residential buildings
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild className="bg-white text-urbem-blue hover:bg-gray-100">
                <Link to="/research">Explore Research</Link>
              </Button>
              <Button asChild variant="outline" className="border-white text-white hover:bg-white/10">
                <Link to="/methodology">Our Methodology</Link>
              </Button>
            </div>
          </div>
          
          <div className="lg:w-1/2 mt-8 lg:mt-0 max-w-md mx-auto lg:max-w-none">
            <div className="rounded-lg overflow-hidden shadow-lg border-4 border-white/20">
              <AspectRatio ratio={4/3}>
                <img 
                  src="/lovable-uploads/67cc93ce-0ba9-4c84-aff1-7cd08726a9b5.png"
                  alt="German energy efficient residential building" 
                  className="object-cover w-full h-full"
                />
              </AspectRatio>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
