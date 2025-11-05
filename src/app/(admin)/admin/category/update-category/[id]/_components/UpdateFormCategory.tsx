import { Category } from "@/app/types";
import CustomFormField, {
  FormFieldType,
} from "@/components/shared/CustomFormField";
import ErrorTriangle from "@/components/shared/ErrorTriangle";
import SubmitButton from "@/components/shared/SubmitButton";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { MutationCategorySchema } from "./schema";

interface Props {
  categoryId: string;
  category: Category | null;
}

const UpdateFormCategory = ({ category, categoryId }: Props) => {
  const [error, setError] = useState<string | null>(null);
  const form = useForm<z.infer<typeof MutationCategorySchema>>({
    mode: "all",
    resolver: zodResolver(MutationCategorySchema),
    defaultValues: {
      name: category?.name,
      description: category?.description || "",
      isActive: category?.isActive || false,
    },
  });

  function onSubmit(values: z.infer<typeof MutationCategorySchema>) {
    setError(null);
    // mutation.mutate(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <CustomFormField
          name="name"
          control={form.control}
          fieldType={FormFieldType.INPUT}
          label="Name"
          placeholder="Category Name"
        />

        <CustomFormField
          name="description"
          control={form.control}
          fieldType={FormFieldType.TEXTAREA}
          label="Description"
          placeholder="Category Description"
        />

        <CustomFormField
          name="isActive"
          control={form.control}
          fieldType={FormFieldType.CHECKBOX}
          label="Active (Category will be visible to users)"
        />

        {error && <ErrorTriangle message={error} />}

        <SubmitButton
          //   isLoading={mutation.isPending}
          loadingText="Signing in..."
        >
          Sign In
        </SubmitButton>
      </form>
    </Form>
    // <form onSubmit={handleSubmit} className="space-y-6">
    //   <div className="space-y-2">
    //     <Label htmlFor="id" className="text-slate-300">
    //       Category ID
    //     </Label>
    //     <Input
    //       id="id"
    //       value={categoryId || ""}
    //       disabled
    //       className="bg-slate-800 border-slate-700 text-slate-500"
    //     />
    //   </div>

    //   <div className="space-y-2">
    //     <Label htmlFor="name" className="text-slate-300">
    //       Category Name <span className="text-red-400">*</span>
    //     </Label>
    //     <Input
    //       id="name"
    //       name="name"
    //       value={formData.name}
    //       onChange={handleInputChange}
    //       placeholder="e.g., Fashion, Technology, Lifestyle"
    //       className="bg-slate-800 border-slate-700 text-white"
    //       required
    //       disabled={isSubmitting || isDeleting}
    //     />
    //   </div>

    //   <div className="space-y-2">
    //     <Label htmlFor="description" className="text-slate-300">
    //       Description
    //     </Label>
    //     <Textarea
    //       id="description"
    //       name="description"
    //       value={formData.description}
    //       onChange={handleInputChange}
    //       placeholder="Enter category description..."
    //       className="bg-slate-800 border-slate-700 text-white min-h-[120px]"
    //     />
    //   </div>

    //   <div className="flex items-center space-x-2">
    //     <Checkbox
    //       id="isActive"
    //       checked={formData.isActive}
    //       onCheckedChange={(checked) =>
    //         setFormData((prev) => ({
    //           ...prev,
    //           isActive: checked as boolean,
    //         }))
    //       }
    //       disabled={isSubmitting || isDeleting}
    //       className="border-slate-700 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
    //     />
    //     <Label htmlFor="isActive" className="text-slate-300 cursor-pointer">
    //       Active (Category will be visible to users)
    //     </Label>
    //   </div>

    //   <div className="flex gap-4 pt-4">
    //     <Button
    //       type="submit"
    //       disabled={isSubmitting || isDeleting || isLoading}
    //       className="bg-emerald-500 hover:bg-emerald-600 text-white disabled:opacity-50"
    //     >
    //       {isSubmitting ? (
    //         <>
    //           <Loader2 className="mr-2 h-4 w-4 animate-spin" />
    //           Updating...
    //         </>
    //       ) : (
    //         <>
    //           <Save className="mr-2 h-4 w-4" />
    //           Update Category
    //         </>
    //       )}
    //     </Button>
    //     <Button
    //       type="button"
    //       variant="outline"
    //       onClick={() => router.push("/admin/category")}
    //       disabled={isSubmitting || isDeleting}
    //       className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-50"
    //     >
    //       Cancel
    //     </Button>
    //   </div>
    // </form>
  );
};

export default UpdateFormCategory;
