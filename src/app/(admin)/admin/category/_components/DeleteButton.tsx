import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useQueryClient } from "@tanstack/react-query";
import { Category } from "@/app/types";

interface Props {
  data: Category;
  open: boolean;
  onOpenChange: (value: boolean) => void;
}

const DeleteButton = ({ data, open, onOpenChange }: Props) => {
  const queryClient = useQueryClient();
  const isPending = false;

  //   const { mutate, isPending } = useMutation({
  //     mutationFn: () => {
  //       return apiClient.delete(`/equipment/delete/${data.id}`);
  //     },
  //     onSuccess: (data) => {
  //       if (data.data.success) {
  //         toast({
  //           title: "Equipment deleted successfully",
  //         });
  //         queryClient.invalidateQueries({ queryKey: ["equipments"] });
  //         onOpenChange(false);
  //       } else {
  //         toast({
  //           title: "Failed to delete equipment",
  //           variant: "success",
  //         });
  //         onOpenChange(false);
  //       }
  //     },
  //     onError: (error) => {
  //       toast({
  //         title: "Failed to delete equipment",
  //         variant: "error",
  //       });
  //       console.error("Failed", error);
  //     },
  //   });

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="bg-slate-800 border-slate-700">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-white">
            Are you absolutely sure?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-slate-300">
            This action cannot be undone. This will permanently delete &nbsp;
            <span className="font-semibold text-emerald-400">
              {data.name}
            </span>{" "}
            &nbsp;from the database.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={isPending}
            className="py-2 px-4 bg-slate-700 border-slate-600 text-white hover:bg-slate-600 hover:text-white"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            className="bg-rose-500 hover:bg-rose-600 text-white py-2 px-4"
            // disabled={isPending}
            // onClick={() => mutate()}
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteButton;
