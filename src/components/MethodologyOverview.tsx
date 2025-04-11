
import { CheckCircle } from "lucide-react";

const methodologySteps = [
  {
    title: "Data Collection",
    description: "Comprehensive gathering of building data, energy consumption metrics, architectural specifications, and environmental conditions."
  },
  {
    title: "Parametric Analysis",
    description: "Detailed modeling of building components and systems to identify key variables affecting energy performance."
  },
  {
    title: "Performance Simulation",
    description: "Advanced computational simulation of energy flows, thermal dynamics, and operational efficiency throughout annual cycles."
  },
  {
    title: "Validation & Calibration",
    description: "Rigorous comparison of model predictions with measured data to ensure research accuracy and reliability."
  }
];

const MethodologyOverview = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-urbem-blue mb-4">Research Methodology</h2>
          <p className="text-urbem-gray max-w-2xl mx-auto">
            Our structured approach ensures scientific rigor and reproducible results in building energy analysis
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {methodologySteps.map((step, index) => (
            <div key={index} className="flex gap-4 mb-8">
              <div className="flex-shrink-0 text-urbem-blue">
                <CheckCircle className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-urbem-blue mb-2">{step.title}</h3>
                <p className="text-urbem-gray">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MethodologyOverview;
