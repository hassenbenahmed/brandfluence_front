"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import BreadCrumbList from "@/components/shared/BreadCrumbList";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { graphqlClient } from "@/lib/graphql-client";
import { CREATE_CATEGORY } from "../_components/query/category-mutations";
import { toast } from "sonner";

const page = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    isActive: true,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast.error("Category name is required");
      return;
    }

    setIsSubmitting(true);
    
    try {
      console.log("Creating category:", formData);
      
      const data = await graphqlClient.request(CREATE_CATEGORY, {
        input: {
          name: formData.name.trim(),
          description: formData.description.trim() || null,
          isActive: formData.isActive,
        },
      });

      console.log("Category created:", data);
      toast.success(`Category "${formData.name}" created successfully!`);
      
      // Redirect to category list after short delay
      setTimeout(() => {
        router.push("/admin/category");
      }, 1000);
      
    } catch (error: any) {
      console.error("Error creating category:", error);
      
      if (error.response?.errors) {
        const errorMessage = error.response.errors[0]?.message || "Failed to create category";
        toast.error(errorMessage);
      } else {
        toast.error(`Failed to create category: ${error.message}`);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-1 h-10 bg-linear-to-b from-emerald-400 to-emerald-600 rounded-full" />
          <h1 className="text-3xl font-semibold text-white">Add New Category</h1>
        </div>
        <Button
          variant="outline"
          onClick={() => router.push("/admin/category")}
          className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Categories
        </Button>
      </div>

      <BreadCrumbList
        breadCrumbs={[
          { label: "Dashboard", href: "/admin" },
          { label: "Category", href: "/admin/category" },
          { label: "Add Category", href: "/admin/category/addcategory" },
        ]}
      />

      {/* Form */}
      <Card className="bg-slate-900 border-emerald-500/10">
        <CardHeader>
          <CardTitle className="text-white">Category Information</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Category Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-300">
                Category Name <span className="text-red-400">*</span>
              </Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g., Fashion, Technology, Lifestyle"
                className="bg-slate-800 border-slate-700 text-white"
                required
                disabled={isSubmitting}
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-slate-300">
                Description
              </Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter category description..."
                className="bg-slate-800 border-slate-700 text-white min-h-[120px]"
              />
            </div>

            {/* Is Active */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="isActive"
                checked={formData.isActive}
                onCheckedChange={(checked) =>
                  setFormData((prev) => ({ ...prev, isActive: checked as boolean }))
                }
                className="border-slate-700 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
              />
              <Label
                htmlFor="isActive"
                className="text-slate-300 cursor-pointer"
              >
                Active (Category will be visible to users)
              </Label>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <Button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 text-white"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Create Category
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push("/admin/category")}
                className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Help Card */}
      <Card className="bg-slate-900 border-emerald-500/10">
        <CardHeader>
          <CardTitle className="text-white text-sm">💡 Tips</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-slate-400">
          <p>• Choose a clear and descriptive name for your category</p>
          <p>• The slug will be used in URLs, so keep it simple and readable</p>
          <p>• Add a detailed description to help users understand the category</p>
          <p>• Inactive categories won&apos;t be visible to regular users</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default page;
