import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Ban, Check, CheckCircle2 } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

interface Props {
  id: string;
  isActive: boolean;
}

const options = [
  {
    id: true,
    label: "Active",
    icon: <CheckCircle2 className="size-4 text-emerald-400" />,
  },
  {
    id: false,
    label: "Inactive",
    icon: <Ban className="size-4 text-rose-400" />,
  },
];

export default function StatusButton({ isActive, id }: Props) {
  const [open, setOpen] = useState<boolean>(false);
  const [selectedValue, setSelectedValue] = useState<boolean>(isActive);
  const queryClient = useQueryClient();
  const isPending = false;

  //   const { mutate, isPending } = useMutation({
  //     mutationFn: ({ isActive }: { isActive: boolean }) => {
  //       return apiClient.patch(`/equipment/patch/${id}`, { isActive: isActive });
  //     },
  //     onSuccess: (data) => {
  //         if (data.data.success) {
  //           toast({
  //             title: "Equipment updated successfully",
  //           });
  //           queryClient.invalidateQueries({ queryKey: ["equipments", id] });
  //           setOpen(false);
  //         } else {
  //           toast({
  //             title: "Failed to update equipment",
  //             variant: "success",
  //           });
  //           setOpen(false);
  //         }
  //     },
  //     onError: (error) => {
  //       toast({
  //         title: "Failed to update equipment",
  //         variant: "error",
  //       });
  //       console.error("Failed", error);
  //     },
  //   });

  const handleFilterChange = (value: boolean) => {
    setSelectedValue(value);
    // mutate({ isActive: value });
  };

  return (
    <div className="flex flex-col gap-4">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            size="icon"
            className={cn(
              "shadow-none w-10 h-11 transition-colors",
              selectedValue
                ? "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                : "bg-rose-500/10 text-rose-400 hover:bg-rose-500/20"
            )}
            disabled={isPending}
          >
            {selectedValue ? (
              <CheckCircle2 className="size-5 text-emerald-400" />
            ) : (
              <Ban className="size-5 text-rose-400" />
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-36 p-1 bg-slate-700 border-slate-600">
          <div className="space-y-1">
            {options.map((option, index) => (
              <button
                key={index}
                className={cn(
                  "w-full h-10 flex items-center gap-2  px-3 rounded-md text-sm font-medium transition-colors",
                  option.id
                    ? "text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20"
                    : "text-rose-400 bg-rose-500/10 hover:bg-rose-500/20"
                )}
                disabled={isPending}
                onClick={() => handleFilterChange(option.id)}
              >
                {option.icon}
                {option.label}

                {selectedValue === option.id && (
                  <Check
                    className={
                      option.id
                        ? "text-emerald-400 size-5 ml-auto"
                        : "text-rose-400 size-5 ml-auto"
                    }
                  />
                )}
              </button>
            ))}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
