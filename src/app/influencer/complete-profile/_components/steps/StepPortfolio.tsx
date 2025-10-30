"use client";

import { ProfileFormData } from "../types";
import SubmitButton from "@/components/shared/SubmitButton";

interface Props {
  formData: ProfileFormData;
  onUpdate: (updates: Partial<ProfileFormData>) => void;
  onNext: () => void;
}

export default function StepPortfolio({ onNext }: Props) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-2">
          Portfolio & Past Collaborations
        </h3>
        <p className="text-slate-400 text-sm mb-6">
          This step is optional. You can add portfolio items and past
          collaborations later from your dashboard.
        </p>
      </div>

      <div className="bg-slate-700/50 rounded-lg p-6 text-center border-2 border-dashed border-slate-600">
        <p className="text-slate-400 mb-2">📸 Portfolio Media</p>
        <p className="text-slate-500 text-sm">
          Coming soon - Add your best work
        </p>
      </div>

      <div className="bg-slate-700/50 rounded-lg p-6 text-center border-2 border-dashed border-slate-600">
        <p className="text-slate-400 mb-2">🤝 Past Collaborations</p>
        <p className="text-slate-500 text-sm">
          Coming soon - Showcase your brand partnerships
        </p>
      </div>

      <SubmitButton isLoading={false}>Skip & Continue</SubmitButton>
    </form>
  );
}
