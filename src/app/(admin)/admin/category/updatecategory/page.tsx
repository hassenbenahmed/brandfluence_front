"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import BreadCrumbList from "@/components/shared/BreadCrumbList";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Save, Trash2, Loader2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { graphqlClient } from "@/lib/graphql-client";
import { UPDATE_CATEGORY, DELETE_CATEGORY, GET_CATEGORY } from "../_components/query/category-mutations";
import { toast } from "sonner";

const page = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryId = searchParams.get("id");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    isActive: true,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch category data
  useEffect(() => {
    const fetchCategory = async () => {
      if (!categoryId) {
        toast.error("Category ID is missing");
        router.push("/admin/category");
        return;
      }

      setIsLoading(true);
      
      try {
        console.log("Fetching category:", categoryId);
        
        const data = await graphqlClient.request(GET_CATEGORY, {
          id: categoryId,
        });

        console.log("Category data received:", data);
        
        if (data.category) {
          setFormData({
            name: data.category.name || "",
            description: data.category.description || "",
            isActive: data.category.isActive !== false,
          });
        } else {
          toast.error("Category not found");
          router.push("/admin/category");
        }
      } catch (error: any) {
        console.error("Error fetching category:", error);
        toast.error("Failed to load category");
        router.push("/admin/category");
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategory();
  }, [categoryId, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast.error("Category name is required");
      return;
    }

    if (!categoryId) {
      toast.error("Category ID is missing");
      return;
    }

    setIsSubmitting(true);
    
    try {
      console.log("Updating category:", categoryId, formData);
      
      const data = await graphqlClient.request(UPDATE_CATEGORY, {
        id: categoryId,
        input: {
          name: formData.name.trim(),
          description: formData.description.trim() || null,
          isActive: formData.isActive,
        },
      });

      console.log("Category updated:", data);
      toast.success(`Category "${formData.name}" updated successfully!`);
      
      // Redirect to category list after short delay
      setTimeout(() => {
        router.push("/admin/category");
      }, 1000);
      
    } catch (error: any) {
      console.error("Error updating category:", error);
      
      if (error.response?.errors) {
        const errorMessage = error.response.errors[0]?.message || "Failed to update category";
        toast.error(errorMessage);
      } else {
        toast.error(`Failed to update category: ${error.message}`);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!categoryId) {
      toast.error("Category ID is missing");
      return;
    }

    setIsDeleting(true);
    
    try {
      console.log("Deleting category:", categoryId);
      
      const data = await graphqlClient.request(DELETE_CATEGORY, {
        id: categoryId,
      });

      console.log("Category deleted:", data);
      toast.success("Category deleted successfully!");
      
      // Redirect to category list
      router.push("/admin/category");
      
    } catch (error: any) {
      console.error("Error deleting category:", error);
      
      if (error.response?.errors) {
        const errorMessage = error.response.errors[0]?.message || "Failed to delete category";
        toast.error(errorMessage);
      } else {
        toast.error(`Failed to delete category: ${error.message}`);
      }
    } finally {
      setIsDeleting(false);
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-1 h-10 bg-linear-to-b from-emerald-400 to-emerald-600 rounded-full" />
          <h1 className="text-3xl font-semibold text-white">Update Category</h1>
        </div>
        <div className="flex gap-2">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="outline"
                className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-slate-900 border-slate-700">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-white">
                  Are you sure?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-slate-400">
                  This action cannot be undone. This will permanently delete the
                  category and remove all associated data.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  className="bg-red-500 hover:bg-red-600 text-white"
                >
                  Delete Category
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <Button
            variant="outline"
            onClick={() => router.push("/admin/category")}
            className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Categories
          </Button>
        </div>
      </div>

      <BreadCrumbList
        breadCrumbs={[
          { label: "Dashboard", href: "/admin" },
          { label: "Category", href: "/admin/category" },
          { label: "Update Category", href: "/admin/category/updatecategory" },
        ]}
      />

      {/* Form */}
      <Card className="bg-slate-900 border-emerald-500/10">
        <CardHeader>
          <CardTitle className="text-white">Category Information</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Category ID (Read-only) */}
            <div className="space-y-2">
              <Label htmlFor="id" className="text-slate-300">
                Category ID
              </Label>
              <Input
                id="id"
                value={categoryId || ""}
                disabled
                className="bg-slate-800 border-slate-700 text-slate-500"
              />
            </div>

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
                disabled={isSubmitting || isDeleting}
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
                disabled={isSubmitting || isDeleting}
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
                disabled={isSubmitting || isDeleting || isLoading}
                className="bg-emerald-500 hover:bg-emerald-600 text-white disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Update Category
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push("/admin/category")}
                disabled={isSubmitting || isDeleting}
                className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-50"
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className="bg-slate-900 border-emerald-500/10">
        <CardHeader>
          <CardTitle className="text-white text-sm">ℹ️ Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-slate-400">
          <p>• Changes to the category will be reflected immediately</p>
          <p>• Deactivating a category will hide it from users but won&apos;t delete it</p>
          <p>• Deleting a category is permanent and cannot be undone</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default page;
