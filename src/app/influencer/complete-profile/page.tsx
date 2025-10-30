"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQueryState, parseAsInteger } from "nuqs";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import Step1Instagram from "./_components/steps/step-1-instagram";
import Step2PersonalInfo from "./_components/steps/step-2-personal-info";
import Step3Languages from "./_components/steps/step-3-languages";
import Step4SocialNetworks from "./_components/steps/step-4-social-networks";
import Step5Niches from "./_components/steps/step-5-niches";
import Step6Collaboration from "./_components/steps/step-6-collaboration";
import Step7Portfolio from "./_components/steps/step-7-portfolio";
import Step8Review from "./_components/steps/step-8-review";

export interface ProfileFormData {
  // Step 1
  instagramUsername: string;
  pseudo: string;
  instagramData: any;

  // Step 2
  biography: string;
  localisation: string;
  siteWeb: string;
  disponibiliteCollaboration: string;

  // Step 3
  langues: string[];
  typeContenu: string[];

  // Step 4
  reseauxSociaux: Array<{
    plateforme: string;
    urlProfil: string;
    nombreAbonnes: string;
    tauxEngagement: string;
    moyenneVues: string;
    moyenneLikes: string;
    moyenneCommentaires: string;
    frequencePublication: string;
  }>;

  // Step 5
  selectedCategories: string[];
  centresInteret: string[];

  // Step 6
  offresCollaboration: Array<{
    typeCollaboration: string;
    tarifMinimum: string;
    tarifMaximum: string;
    conditions: string;
  }>;

  // Step 7
  portfolioMedia: Array<{
    imageUrl: string;
    title: string;
    description: string;
    dateCreation: string;
  }>;
  collaborations: Array<{
    nomMarque: string;
    campagne: string;
    periode: string;
    resultats: string;
    lienPublication: string;
  }>;
}

const STEPS = [
  {
    number: 1,
    title: "Instagram",
    description: "Connect your Instagram account",
  },
  {
    number: 2,
    title: "Profile Info",
    description: "Add your biography and location",
  },
  {
    number: 3,
    title: "Languages & Content",
    description: "Select languages and content types",
  },
  {
    number: 4,
    title: "Social Network Stats",
    description: "Add your main social network statistics",
  },
  {
    number: 5,
    title: "Categories",
    description: "Choose your content categories",
  },
  {
    number: 6,
    title: "Collaboration Offers",
    description: "Define your collaboration packages",
  },
  {
    number: 7,
    title: "Portfolio",
    description: "Showcase your work",
  },
  {
    number: 8,
    title: "Review",
    description: "Review and submit",
  },
];

export default function CompleteProfilePage() {
  const router = useRouter();
  const [step, setStep] = useQueryState("step", parseAsInteger.withDefault(1));
  const [userId] = useQueryState("userId");
  const [email] = useQueryState("email");

  const [formData, setFormData] = useQueryState<ProfileFormData>("formData", {
    defaultValue: {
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
    },
    parse: (value) => JSON.parse(value),
    serialize: (value) => JSON.stringify(value),
  });

  // Validate step is within bounds
  useEffect(() => {
    if (step < 1 || step > STEPS.length) {
      setStep(1);
    }
  }, [step, setStep]);

  const handleNext = () => {
    if (step < STEPS.length) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleUpdateFormData = (updates: Partial<ProfileFormData>) => {
    setFormData({ ...formData, ...updates });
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
          <Step5Niches
            formData={formData}
            onUpdate={handleUpdateFormData}
            onNext={handleNext}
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
    <main className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {STEPS.map((stepItem, idx) => (
              <div key={stepItem.number} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                    step >= stepItem.number
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-700 text-slate-400"
                  }`}
                >
                  {stepItem.number}
                </div>
                {idx < STEPS.length - 1 && (
                  <div
                    className={`flex-1 h-1 mx-2 transition-colors ${
                      step > stepItem.number ? "bg-emerald-600" : "bg-slate-700"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white mb-1">
              {STEPS[step - 1].title}
            </h1>
            <p className="text-slate-400">{STEPS[step - 1].description}</p>
            <p className="text-sm text-slate-500 mt-2">
              Step {step} of {STEPS.length}
            </p>
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 mb-8">
          {renderStep()}
        </div>

        {/* Back Button */}
        {step > 1 && (
          <div className="flex justify-start">
            <Button
              onClick={handlePrevious}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:text-white bg-transparent"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
