import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function useMultiStep(totalSteps, initialStep = 1) {
  const location = useLocation();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(
    () => location.state?.currentStep ?? initialStep,
  );

  useEffect(() => {
    if (location.state?.currentStep !== currentStep) {
      navigate(location.pathname, {
        replace: true,
        state: {
          ...location.state,
          currentStep,
        },
      });
    }
  }, [currentStep, location.pathname, location.state, navigate]);

  const nextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, initialStep));
  };

  const goToStep = (step) => {
    if (step >= initialStep && step <= totalSteps) {
      setCurrentStep(step);
    }
  };

  const resetSteps = () => {
    setCurrentStep(initialStep);
  };

  return {
    currentStep,
    nextStep,
    prevStep,
    goToStep,
    resetSteps,
  };
}