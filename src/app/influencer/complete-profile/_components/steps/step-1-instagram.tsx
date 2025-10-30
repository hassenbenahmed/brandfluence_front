"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { ProfileFormData } from "../../page";
import { Step1InstagramSchema, Step1InstagramType } from "../schema";
import { Form } from "@/components/ui/form";
import CustomFormField, {
  FormFieldType,
} from "@/components/shared/CustomFormField";
import SubmitButton from "@/components/shared/SubmitButton";
import ErrorTriangle from "@/components/shared/ErrorTriangle";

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
    onNext();
    // setLoading(true);
    // setError("");
    // try {
    //   const response = await fetch("/api/instagram/fetch", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({ username }),
    //   });

    //   const data = await response.json();

    //   if (data.success) {
    //     onUpdate({
    //       instagramUsername: username,
    //       instagramData: data.data,
    //     });
    //     setTimeout(onNext, 1000);
    //   } else {
    //     setError(data.message || "Failed to fetch Instagram data");
    //   }
    // } catch (err) {
    //   setError("Failed to fetch Instagram data. Please try again.");
    // } finally {
    //   setLoading(false);
    // }
  };

  if (formData.instagramData) {
    return (
      <div className="space-y-6">
        <div className="bg-slate-700 rounded-lg p-6">
          <div className="flex items-center gap-4 mb-4">
            <img
              src={
                formData.instagramData.profile_picture_url || "/placeholder.svg"
              }
              alt={formData.instagramData.username}
              className="w-16 h-16 rounded-full object-cover border-2 border-emerald-500"
            />
            <div>
              <h3 className="text-xl font-semibold text-white">
                @{formData.instagramData.username}
              </h3>
              <p className="text-slate-300 text-sm">
                {formData.instagramData.biography}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-slate-600 rounded p-3 text-center">
              <p className="text-2xl font-bold text-emerald-400">
                {(formData.instagramData.followers_count / 1000).toFixed(0)}K
              </p>
              <p className="text-xs text-slate-400">Followers</p>
            </div>
            <div className="bg-slate-600 rounded p-3 text-center">
              <p className="text-2xl font-bold text-emerald-400">
                {(formData.instagramData.following_count / 1000).toFixed(0)}K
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

          {formData.instagramData.posts &&
            formData.instagramData.posts.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-white mb-3">
                  Recent Posts
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  {formData.instagramData.posts.slice(0, 6).map((post: any) => (
                    <img
                      key={post.id}
                      src={post.media_url || "/placeholder.svg"}
                      alt="post"
                      className="w-full h-24 object-cover rounded"
                    />
                  ))}
                </div>
              </div>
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
