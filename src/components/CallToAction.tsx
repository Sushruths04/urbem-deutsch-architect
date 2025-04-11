
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CallToAction = () => {
  return (
    <section className="py-12 md:py-16 bg-urbem-blue text-white">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Interested in Our Research?</h2>
        <p className="text-lg opacity-90 max-w-2xl mx-auto mb-8">
          We're continuously expanding our research on German building energy performance. Connect with us to learn more or contribute to our work.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild className="bg-white text-urbem-blue hover:bg-gray-100">
            <Link to="/contact">Contact Us</Link>
          </Button>
          <Button asChild variant="outline" className="border-white text-white hover:bg-white/10">
            <Link to="/publications">View Publications</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
