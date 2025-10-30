"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Step1InstagramSchema, Step1InstagramType } from "../schema";
import { Form } from "@/components/ui/form";
import CustomFormField, {
  FormFieldType,
} from "@/components/shared/CustomFormField";
import SubmitButton from "@/components/shared/SubmitButton";
import ErrorTriangle from "@/components/shared/ErrorTriangle";
import { ProfileFormData } from "../types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import apiClient from "@/lib/api_client";

interface Step1Props {
  formData: ProfileFormData;
  onUpdate: (updates: Partial<ProfileFormData>) => void;
  onNext: () => void;
  userId: string;
}

export default function Step1Instagram({
  formData,
  onUpdate,
  onNext,
  userId,
}: Step1Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const form = useForm<Step1InstagramType>({
    resolver: zodResolver(Step1InstagramSchema),
    defaultValues: {
      instagramUsername: formData.instagramUsername || "",
      pseudo: formData.pseudo || "",
    },
  });

  const onSubmit = (data: Step1InstagramType) => {
    onUpdate({
      instagramUsername: data.instagramUsername,
      pseudo: data.pseudo || "",
    });
    onNext();
  };

  const handleFetchInstagram = async () => {
    const isValid = await form.trigger("instagramUsername");
    if (!isValid) {
      return;
    }

    const username = form.getValues("instagramUsername");
    onUpdate({ instagramUsername: username });
    setLoading(true);
    setError("");
    try {
      const response = await apiClient.get(
        `/info?username_or_id_or_url=${username}`
      );

      // Check if data exists in response
      if (response.data && response.data.data) {
        const data = response.data.data;

        // Auto-fill form data from Instagram API
        onUpdate({
          instagramUsername: data.username,
          pseudo: data.full_name || "",
          instagramData: data,
          // Step 2 - Personal Info
          biography: data.biography || "",
          siteWeb: data.external_url || "",
          // Step 4 - Social Networks (Instagram)
          reseauxSociaux: [
            {
              plateforme: "INSTAGRAM",
              urlProfil: `https://instagram.com/${data.username}`,
              nombreAbonnes: String(data.follower_count || 0),
              tauxEngagement: "0", // Will need to be calculated or entered manually
              moyenneVues: "",
              moyenneLikes: "",
              moyenneCommentaires: "",
              frequencePublication: "HEBDOMADAIRE", // Default value
            },
          ],
        });
        setTimeout(onNext, 1000);
      } else {
        setError("Failed to fetch Instagram data");
      }
    } catch (err) {
      console.error("Instagram fetch error:", err);
      setError("Failed to fetch Instagram data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (formData.instagramData) {
    return (
      <div className="space-y-6">
        <div className="bg-slate-700 rounded-lg p-6">
          <div className="flex items-center gap-4 mb-4">
            <Avatar className="w-16 h-16">
              <AvatarFallback className="bg-emerald-600 text-white text-xl font-semibold">
                {formData.instagramData.username?.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-white">
                @{formData.instagramData.username}
              </h3>
              {formData.instagramData.full_name && (
                <p className="text-slate-400 text-sm">
                  {formData.instagramData.full_name}
                </p>
              )}
            </div>
          </div>

          {formData.instagramData.biography && (
            <p className="text-slate-300 text-sm mb-4 whitespace-pre-line">
              {formData.instagramData.biography}
            </p>
          )}

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-slate-600 rounded p-3 text-center">
              <p className="text-2xl font-bold text-emerald-400">
                {formData.instagramData.follower_count >= 1000
                  ? `${(formData.instagramData.follower_count / 1000).toFixed(
                      1
                    )}K`
                  : formData.instagramData.follower_count}
              </p>
              <p className="text-xs text-slate-400">Followers</p>
            </div>
            <div className="bg-slate-600 rounded p-3 text-center">
              <p className="text-2xl font-bold text-emerald-400">
                {formData.instagramData.following_count >= 1000
                  ? `${(formData.instagramData.following_count / 1000).toFixed(
                      1
                    )}K`
                  : formData.instagramData.following_count}
              </p>
              <p className="text-xs text-slate-400">Following</p>
            </div>
            <div className="bg-slate-600 rounded p-3 text-center">
              <p className="text-2xl font-bold text-emerald-400">
                {formData.instagramData.media_count}
              </p>
              <p className="text-xs text-slate-400">Posts</p>
            </div>
          </div>

          {formData.instagramData.public_email && (
            <p className="text-slate-300 text-sm mb-2">
              <span className="text-slate-400">Email:</span>{" "}
              {formData.instagramData.public_email}
            </p>
          )}

          {formData.instagramData.biography_email && (
            <p className="text-slate-300 text-sm mb-2">
              <span className="text-slate-400">Contact:</span>{" "}
              {formData.instagramData.biography_email}
            </p>
          )}

          {formData.instagramData.external_url && (
            <p className="text-slate-300 text-sm">
              <span className="text-slate-400">Website:</span>{" "}
              <a
                href={formData.instagramData.external_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-300"
              >
                {formData.instagramData.external_url}
              </a>
            </p>
          )}
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="pseudo"
              label="Display Name (Optional)"
              placeholder="How you want to be called"
            />

            <SubmitButton isLoading={false}>Continue</SubmitButton>
          </form>
        </Form>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <p className="text-slate-300">
          Connect your Instagram account to get started
        </p>

        {error && <ErrorTriangle message={error} />}

        <div className="flex gap-2">
          <div className="flex-1">
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="instagramUsername"
              label="Instagram Username"
              placeholder="Enter your Instagram username"
            />
          </div>
          <button
            type="button"
            onClick={handleFetchInstagram}
            disabled={loading}
            className="mt-8 px-6 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md font-medium disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Fetch"}
          </button>
        </div>

        <SubmitButton isLoading={false}>Continue</SubmitButton>
      </form>
    </Form>
  );
}
