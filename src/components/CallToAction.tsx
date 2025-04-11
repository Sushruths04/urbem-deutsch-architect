
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const CallToAction = () => {
  return (
    <section className="py-12 md:py-16 bg-urbem-blue text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/3 order-2 md:order-1">
            <div className="rounded-lg overflow-hidden shadow-lg border-2 border-white/20">
              <AspectRatio ratio={4/3}>
                <img 
                  src="/lovable-uploads/c6986aec-fdd3-4281-831c-f683eb7a8a8c.png"
                  alt="Energy efficient German building with solar panels" 
                  className="object-cover w-full h-full"
                />
              </AspectRatio>
            </div>
          </div>
          
          <div className="md:w-2/3 text-center md:text-left order-1 md:order-2">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Interested in Our Research?</h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto md:mx-0 mb-8">
              We're continuously expanding our research on German building energy performance. Connect with us to learn more or contribute to our work.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button asChild className="bg-white text-urbem-blue hover:bg-gray-100">
                <Link to="/contact">Contact Us</Link>
              </Button>
              <Button asChild variant="outline" className="border-white text-white hover:bg-white/10">
                <Link to="/publications">View Publications</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
