
import { useLocation } from "react-router-dom";
import { getStepNumber, getTotalSteps } from "../utils/helpers";

const StepProgress = () => {
  const location = useLocation();
  const currentStep = getStepNumber(location.pathname);
  const totalSteps = getTotalSteps();

  return (
    <div className="mb-6 text-center">
      <p className="text-urbem-gray">
        Step {currentStep} of {totalSteps}
      </p>
      <div className="w-full bg-gray-200 h-2 mt-2 rounded-full overflow-hidden">
        <div 
          className="bg-urbem-blue h-full rounded-full transition-all duration-300"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>
    </div>
  );
};

export default StepProgress;
