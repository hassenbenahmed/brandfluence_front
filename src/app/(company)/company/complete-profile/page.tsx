"use client";
import { useQueryState } from "nuqs";
import { useEffect } from "react";
import { getStepBySlug, STEPS } from "./_components/constants";

const CompanyCompleteProfile = () => {
  const [stepSlug, setStepSlug] = useQueryState("step", {
    defaultValue: "fetching-instagram",
  });

  // Get current step number from slug
  const currentStep = getStepBySlug(stepSlug || "fetching-instagram");
  const step = currentStep?.number || 1;

  // Validate step is within bounds
  useEffect(() => {
    if (!currentStep) {
      setStepSlug("fetching-instagram");
    }
  }, [currentStep, setStepSlug]);

  const handleNext = () => {
    if (step < STEPS.length) {
      const nextStep = STEPS.find((s) => s.number === step + 1);
      if (nextStep) {
        setStepSlug(nextStep.slug);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      const prevStep = STEPS.find((s) => s.number === step - 1);
      if (prevStep) {
        setStepSlug(prevStep.slug);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleUpdateFormData = (updates: Partial<ProfileFormData>) => {
    updateFormData(updates);
  };
  return <div></div>;
};

export default CompanyCompleteProfile;
