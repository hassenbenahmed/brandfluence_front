"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { ProfileFormData } from "../types";
import SubmitButton from "@/components/shared/SubmitButton";
import ErrorTriangle from "@/components/shared/ErrorTriangle";
import { Category } from "@/app/types";
import { useProfileFormStore } from "@/stores/use-profile-form-store";

interface Props {
  categories?: Category[];
  formData: ProfileFormData;
  onComplete: () => void;
}

export default function StepReview({
  categories,
  formData,
  onComplete,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const { clearFormData } = useProfileFormStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // TODO: Replace with your actual API endpoint
      const response = await fetch("/api/influencer/complete-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSuccess(true);
        // Clear the form data from Zustand store after successful submission
        clearFormData();
        setTimeout(onComplete, 2000);
      } else {
        setError(result.message || "Failed to save profile");
      }
    } catch (err) {
      setError("Failed to save profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto">
          <svg
            className="w-8 h-8 text-emerald-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-white">Profile Completed!</h3>
        <p className="text-slate-400">Redirecting to your dashboard...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-white mb-2">
          Review Your Profile
        </h3>
        <p className="text-slate-400 text-sm">
          Please review your information before submitting
        </p>
      </div>

      {error && <ErrorTriangle message={error} />}

      <div className="space-y-4">
        {/* Instagram Info */}
        <Card className="bg-slate-700 border-slate-600 p-4">
          <h3 className="font-semibold text-white mb-3">Instagram Account</h3>
          <div className="space-y-2 text-sm">
            <p className="text-slate-300">
              <span className="text-slate-400">Username:</span> @
              {formData.instagramUsername}
            </p>
            {formData.pseudo && (
              <p className="text-slate-300">
                <span className="text-slate-400">Display Name:</span>{" "}
                {formData.pseudo}
              </p>
            )}
          </div>
        </Card>

        {/* Profile Info */}
        <Card className="bg-slate-700 border-slate-600 p-4">
          <h3 className="font-semibold text-white mb-3">Profile Information</h3>
          <div className="space-y-2 text-sm">
            <p className="text-slate-300">
              <span className="text-slate-400">Biography:</span>{" "}
              {formData.biography}
            </p>
            <p className="text-slate-300">
              <span className="text-slate-400">Location:</span>{" "}
              {formData.localisation}
            </p>
            {formData.siteWeb && (
              <p className="text-slate-300">
                <span className="text-slate-400">Website:</span>{" "}
                <a
                  href={formData.siteWeb}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300"
                >
                  {formData.siteWeb}
                </a>
              </p>
            )}
            {formData.disponibiliteCollaboration && (
              <p className="text-slate-300">
                <span className="text-slate-400">Availability:</span>{" "}
                {formData.disponibiliteCollaboration.replace(/_/g, " ")}
              </p>
            )}
          </div>
        </Card>

        {/* Languages & Content */}
        {formData.langues.length > 0 && (
          <Card className="bg-slate-700 border-slate-600 p-4">
            <h3 className="font-semibold text-white mb-3">
              Languages & Content Types
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-slate-400 text-xs mb-2">Languages:</p>
                <div className="flex flex-wrap gap-2">
                  {formData.langues.map((lang) => (
                    <span
                      key={lang}
                      className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
              {formData.typeContenu.length > 0 && (
                <div>
                  <p className="text-slate-400 text-xs mb-2">Content Types:</p>
                  <div className="flex flex-wrap gap-2">
                    {formData.typeContenu.map((type) => (
                      <span
                        key={type}
                        className="bg-purple-500/20 text-purple-400 text-xs px-2 py-1 rounded"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Social Networks */}
        {formData.reseauxSociaux.length > 0 && (
          <Card className="bg-slate-700 border-slate-600 p-4">
            <h3 className="font-semibold text-white mb-3">Social Networks</h3>
            <div className="space-y-3">
              {formData.reseauxSociaux.map((network, idx) => (
                <div
                  key={idx}
                  className="bg-slate-600 rounded p-3 space-y-2 text-sm"
                >
                  <p className="text-white font-medium">
                    {network.plateforme.charAt(0).toUpperCase() +
                      network.plateforme.slice(1).toLowerCase()}
                  </p>
                  <p className="text-slate-300">
                    <span className="text-slate-400">Followers:</span>{" "}
                    {Number(network.nombreAbonnes).toLocaleString()}
                  </p>
                  <p className="text-slate-300">
                    <span className="text-slate-400">Engagement Rate:</span>{" "}
                    {network.tauxEngagement}%
                  </p>
                  {network.moyenneVues && (
                    <p className="text-slate-300">
                      <span className="text-slate-400">Avg Views:</span>{" "}
                      {Number(network.moyenneVues).toLocaleString()}
                    </p>
                  )}
                  <p className="text-slate-300">
                    <span className="text-slate-400">Frequency:</span>{" "}
                    {network.frequencePublication.replace(/_/g, " ")}
                  </p>
                  <a
                    href={network.urlProfil}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:text-emerald-300 text-xs block truncate"
                  >
                    {network.urlProfil}
                  </a>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Categories */}
        {formData.selectedCategories.length > 0 && (
          <Card className="bg-slate-700 border-slate-600 p-4">
            <h3 className="font-semibold text-white mb-3">Categories</h3>
            <div className="flex flex-wrap gap-2">
              {formData.selectedCategories.map((categoryId) => {
                const category = categories?.find(
                  (cat) => cat.id === categoryId
                );
                return (
                  <span
                    key={categoryId}
                    className="bg-emerald-500/20 text-emerald-400 text-xs px-2 py-1 rounded"
                  >
                    {category ? category.name : categoryId}
                  </span>
                );
              })}
            </div>
          </Card>
        )}

        {/* Centers of Interest */}
        {formData.centresInteret && formData.centresInteret.length > 0 && (
          <Card className="bg-slate-700 border-slate-600 p-4">
            <h3 className="font-semibold text-white mb-3">
              Centers of Interest
            </h3>
            <div className="flex flex-wrap gap-2">
              {formData.centresInteret.map((interest, idx) => (
                <span
                  key={idx}
                  className="bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs px-3 py-1.5 rounded-full"
                >
                  {interest}
                </span>
              ))}
            </div>
          </Card>
        )}

        {/* Collaboration Offers */}
        {formData.offresCollaboration.length > 0 && (
          <Card className="bg-slate-700 border-slate-600 p-4">
            <h3 className="font-semibold text-white mb-3">
              Collaboration Offers
            </h3>
            <div className="space-y-3">
              {formData.offresCollaboration.map((offer, idx) => (
                <div
                  key={idx}
                  className="bg-slate-600 rounded p-3 space-y-1 text-sm"
                >
                  <p className="text-white font-medium">
                    {offer.typeCollaboration.replace(/_/g, " ")}
                  </p>
                  <p className="text-slate-300">
                    ${offer.tarifMinimum} - ${offer.tarifMaximum}
                  </p>
                  {offer.conditions && (
                    <p className="text-slate-400 text-xs">{offer.conditions}</p>
                  )}
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      <SubmitButton isLoading={loading} loadingText="Saving Profile...">
        Complete Profile
      </SubmitButton>
    </form>
  );
}
