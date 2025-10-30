"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryState } from "nuqs";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import Step1Instagram from "./_components/steps/step-1-instagram";
import Step2PersonalInfo from "./_components/steps/step-2-personal-info";
import Step3Languages from "./_components/steps/step-3-languages";
import Step4SocialNetworks from "./_components/steps/step-4-social-networks";
import Step6Collaboration from "./_components/steps/step-6-collaboration";
import Step7Portfolio from "./_components/steps/step-7-portfolio";
import Step8Review from "./_components/steps/step-8-review";
import { ProfileFormData } from "./_components/types";
import { STEPS, getStepBySlug } from "./_components/constants";
import CompleteProfileProgressIndicator from "./_components/CompleteProfileProgressIndicator";
import { useQuery } from "@tanstack/react-query";
import { CATEGORIES_LIST_KEY } from "@/constant";
import { Category } from "@/app/types";
import { graphqlClient } from "@/lib/graphql-client";
import StepCategories from "./_components/steps/StepCategories";

const CATEGORIES_QUERY = `
query allCategories($isActive: Boolean) {
  allCategories(isActive: $isActive) {
    edges {
      node {
        id
        name
        description
      }
    }
  }
}
`;

export default function CompleteProfilePage() {
  const router = useRouter();
  const [stepSlug, setStepSlug] = useQueryState("step", {
    defaultValue: "fetching-instagram",
  });
  const [userId] = useQueryState("userId");

  const { data, isFetching } = useQuery<QueryResponse>({
    queryKey: [CATEGORIES_LIST_KEY],
    queryFn: () => graphqlClient.request(CATEGORIES_QUERY),
  });

  // Store formData in local state instead of URL
  const [formData, setFormData] = useState<ProfileFormData>({
    instagramUsername: "",
    pseudo: "",
    instagramData: null,
    biography: "",
    localisation: "",
    siteWeb: "",
    disponibiliteCollaboration: "",
    langues: [],
    typeContenu: [],
    reseauxSociaux: [],
    selectedCategories: [],
    centresInteret: [],
    offresCollaboration: [],
    portfolioMedia: [],
    collaborations: [],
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
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <Step1Instagram
            formData={formData}
            onUpdate={handleUpdateFormData}
            onNext={handleNext}
            userId={userId || ""}
          />
        );
      case 2:
        return (
          <Step2PersonalInfo
            formData={formData}
            onUpdate={handleUpdateFormData}
            onNext={handleNext}
          />
        );
      case 3:
        return (
          <Step3Languages
            formData={formData}
            onUpdate={handleUpdateFormData}
            onNext={handleNext}
          />
        );
      case 4:
        return (
          <Step4SocialNetworks
            formData={formData}
            onUpdate={handleUpdateFormData}
            onNext={handleNext}
          />
        );
      case 5:
        return (
          <StepCategories
            formData={formData}
            onUpdate={handleUpdateFormData}
            onNext={handleNext}
            categories={data?.allCategories.edges.map((edge) => edge.node)}
            isFetchingCategories={isFetching}
          />
        );
      case 6:
        return (
          <Step6Collaboration
            formData={formData}
            onUpdate={handleUpdateFormData}
            onNext={handleNext}
          />
        );
      case 7:
        return (
          <Step7Portfolio
            formData={formData}
            onUpdate={handleUpdateFormData}
            onNext={handleNext}
          />
        );
      case 8:
        return (
          <Step8Review
            formData={formData}
            userId={userId || ""}
            onComplete={() => router.push("/influencer/dashboard")}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="max-w-2xl mx-auto">
        <CompleteProfileProgressIndicator step={step} />
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 mb-8">
          {renderStep()}
        </div>
        {step > 1 && (
          <div className="flex justify-start">
            <Button
              onClick={handlePrevious}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-white/10 hover:text-white bg-transparent"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export type QueryResponse = {
  allCategories: {
    edges: Array<{
      node: Category;
    }>;
  };
};
