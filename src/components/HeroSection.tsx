
import { AspectRatio } from "@/components/ui/aspect-ratio";

const HeroSection = () => {
  return (
    <div className="w-full">
      {/* Full-width hero image */}
      <div className="w-full h-[60vh] md:h-[70vh] relative overflow-hidden">
        <img 
          src="/lovable-uploads/b14a131f-42e3-4ba5-b0e2-7b99b64c30a5.png"
          alt="Urban cityscape with diverse building types" 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Project information box */}
      <div className="bg-white shadow-lg border-t-4 border-green-500">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              
              {/* Project details - takes up 2/3 of the space */}
              <div className="lg:col-span-2 space-y-6">
                <h1 className="text-2xl md:text-3xl font-bold text-green-800 leading-tight">
                  HUB4LCA – Heuristic Urban Building Modelling for Life Cycle Assessments
                </h1>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-sage-700">
                  <div className="space-y-3">
                    <p><span className="font-semibold text-green-700">Project Term:</span> 01/2024 – 12/2026</p>
                    <p><span className="font-semibold text-green-700">DFG (German Research Foundation):</span> 531801923</p>
                  </div>
                  <div className="space-y-3">
                    <p><span className="font-semibold text-green-700">Contact:</span> schildt@e3d.rwth-aachen.de</p>
                    <p><span className="font-semibold text-green-700">LinkedIn:</span> <a href="#" className="text-green-600 hover:text-green-800 underline">Project Profile</a></p>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-green-100">
                  <p className="text-sm text-sage-600">
                    <span className="font-semibold">Copyright © 2025 E3D.</span> All Rights Reserved.
                  </p>
                  <p className="text-sm text-sage-600 mt-1">
                    Scorecard data and DB schemas are licensed under a{" "}
                    <a href="#" className="text-green-600 hover:text-green-800 underline">
                      Creative Commons CC BY 4.0 International License
                    </a>.
                  </p>
                </div>
              </div>
              
              {/* University logos - takes up 1/3 of the space */}
              <div className="lg:col-span-1 flex flex-col items-center lg:items-end space-y-4">
                <img 
                  src="/lovable-uploads/e7b2bbf2-0ad4-4dcc-960c-c30c52731286.png" 
                  alt="E3D RWTH Aachen University Logo" 
                  className="h-16 md:h-20 object-contain"
                />
                <div className="text-center lg:text-right">
                  <p className="text-xs text-sage-600">Partner Institutions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
