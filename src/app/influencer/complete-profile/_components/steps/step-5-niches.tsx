"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ProfileFormData } from "../../page";
import { Step5NichesSchema, Step5NichesType } from "../schema";
import { Form } from "@/components/ui/form";
import SubmitButton from "@/components/shared/SubmitButton";
import { useState } from "react";
import { X, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Step5Props {
  formData: ProfileFormData;
  onUpdate: (updates: Partial<ProfileFormData>) => void;
  onNext: () => void;
}

const NICHE_OPTIONS = [
  "Fashion",
  "Beauty",
  "Fitness",
  "Travel",
  "Food",
  "Technology",
  "Lifestyle",
  "Gaming",
  "Music",
  "Art",
  "Photography",
  "Business",
  "Health",
  "Education",
  "Entertainment",
  "Sports",
  "DIY",
  "Home Decor",
  "Parenting",
  "Finance",
];

export default function Step5Niches({
  formData,
  onUpdate,
  onNext,
}: Step5Props) {
  const [tagInput, setTagInput] = useState("");

  const form = useForm<Step5NichesType>({
    resolver: zodResolver(Step5NichesSchema),
    defaultValues: {
      selectedCategories: formData.selectedCategories || [],
      centresInteret: formData.centresInteret || [],
    },
  });

  const onSubmit = (data: Step5NichesType) => {
    onUpdate({
      selectedCategories: data.selectedCategories,
      centresInteret: data.centresInteret,
    });
    onNext();
  };

  const toggleNiche = (niche: string) => {
    const currentNiches = form.getValues("selectedCategories");
    const updated = currentNiches.includes(niche)
      ? currentNiches.filter((n) => n !== niche)
      : [...currentNiches, niche];
    form.setValue("selectedCategories", updated, { shouldValidate: true });
  };

  const addTag = () => {
    const trimmedTag = tagInput.trim();
    if (!trimmedTag) return;

    const currentTags = form.getValues("centresInteret") || [];
    if (!currentTags.includes(trimmedTag)) {
      form.setValue("centresInteret", [...currentTags, trimmedTag], {
        shouldValidate: true,
      });
    }
    setTagInput("");
  };

  const removeTag = (tagToRemove: string) => {
    const currentTags = form.getValues("centresInteret") || [];
    form.setValue(
      "centresInteret",
      currentTags.filter((tag) => tag !== tagToRemove),
      { shouldValidate: true }
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag();
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <p className="text-slate-300">
          Select 1-5 categories that apply to your content
        </p>

        <div>
          <label className="text-white font-medium mb-3 block">
            Categories *
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {NICHE_OPTIONS.map((niche) => (
              <button
                key={niche}
                type="button"
                onClick={() => toggleNiche(niche)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  form.watch("selectedCategories").includes(niche)
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                }`}
              >
                {niche}
              </button>
            ))}
          </div>
          {form.formState.errors.selectedCategories && (
            <p className="text-red-400 text-sm mt-2">
              {form.formState.errors.selectedCategories.message}
            </p>
          )}
        </div>

        <p className="text-sm text-slate-400">
          Selected:{" "}
          {form.watch("selectedCategories").length > 0
            ? form.watch("selectedCategories").join(", ")
            : "None"}{" "}
          ({form.watch("selectedCategories").length}/5)
        </p>

        <div>
          <label className="text-white font-medium mb-2 block">
            Centers of Interest (Optional)
          </label>
          <p className="text-sm text-slate-400 mb-3">
            Add tags to describe your interests
          </p>

          {/* Tag Input */}
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type an interest and press Enter..."
              className="flex-1 bg-slate-700 border border-slate-600 text-white placeholder:text-slate-500 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            <Button
              type="button"
              onClick={addTag}
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          </div>

          {/* Tags Display */}
          <div className="flex flex-wrap gap-2">
            {(form.watch("centresInteret") || []).map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-2 bg-emerald-600/20 text-emerald-400 border border-emerald-600/30 px-3 py-1.5 rounded-full text-sm font-medium"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="hover:text-emerald-300 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>

          {(form.watch("centresInteret") || []).length === 0 && (
            <p className="text-slate-500 text-sm mt-2 italic">
              No interests added yet
            </p>
          )}

          {form.formState.errors.centresInteret && (
            <p className="text-red-400 text-sm mt-2">
              {form.formState.errors.centresInteret.message}
            </p>
          )}
        </div>

        <SubmitButton isLoading={false}>Continue</SubmitButton>
      </form>
    </Form>
  );
}
