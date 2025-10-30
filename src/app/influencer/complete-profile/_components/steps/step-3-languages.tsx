"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ProfileFormData } from "../../page";
import { Step3LanguagesSchema, Step3LanguagesType } from "../schema";
import { Form } from "@/components/ui/form";
import SubmitButton from "@/components/shared/SubmitButton";

interface Step3Props {
  formData: ProfileFormData;
  onUpdate: (updates: Partial<ProfileFormData>) => void;
  onNext: () => void;
}

const LANGUAGES = [
  "English",
  "French",
  "Spanish",
  "German",
  "Italian",
  "Portuguese",
  "Arabic",
  "Chinese",
  "Japanese",
  "Korean",
];
const CONTENT_TYPES = [
  "Photo",
  "Video",
  "Reels",
  "Stories",
  "Live",
  "Carousel",
  "Blog",
  "Podcast",
];

export default function Step3Languages({
  formData,
  onUpdate,
  onNext,
}: Step3Props) {
  const form = useForm<Step3LanguagesType>({
    resolver: zodResolver(Step3LanguagesSchema),
    defaultValues: {
      langues: formData.langues || [],
      typeContenu: formData.typeContenu || [],
    },
  });

  const onSubmit = (data: Step3LanguagesType) => {
    onUpdate({
      langues: data.langues,
      typeContenu: data.typeContenu,
    });
    onNext();
  };

  const toggleLanguage = (lang: string) => {
    const currentLanguages = form.getValues("langues");
    const updated = currentLanguages.includes(lang)
      ? currentLanguages.filter((l) => l !== lang)
      : [...currentLanguages, lang];
    form.setValue("langues", updated, { shouldValidate: true });
  };

  const toggleContentType = (type: string) => {
    const currentTypes = form.getValues("typeContenu");
    const updated = currentTypes.includes(type)
      ? currentTypes.filter((t) => t !== type)
      : [...currentTypes, type];
    form.setValue("typeContenu", updated, { shouldValidate: true });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div>
          <label className="text-lg font-semibold text-white mb-3 block">
            Languages *
          </label>
          <div className="grid grid-cols-2 gap-3">
            {LANGUAGES.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => toggleLanguage(lang)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  form.watch("langues").includes(lang)
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
          {form.formState.errors.langues && (
            <p className="text-red-400 text-sm mt-2">
              {form.formState.errors.langues.message}
            </p>
          )}
        </div>

        <div>
          <label className="text-lg font-semibold text-white mb-3 block">
            Content Types *
          </label>
          <div className="grid grid-cols-2 gap-3">
            {CONTENT_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => toggleContentType(type)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  form.watch("typeContenu").includes(type)
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
          {form.formState.errors.typeContenu && (
            <p className="text-red-400 text-sm mt-2">
              {form.formState.errors.typeContenu.message}
            </p>
          )}
        </div>

        <SubmitButton isLoading={false}>Continue</SubmitButton>
      </form>
    </Form>
  );
}
