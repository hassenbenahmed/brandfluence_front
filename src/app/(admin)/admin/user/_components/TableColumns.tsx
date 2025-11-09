"use client";
import { User } from "@/app/types";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { ColumnDef } from "@tanstack/react-table";
import { formatDate } from "date-fns";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Ban,
  CheckCircle2,
} from "lucide-react";

type ColumnHeaderProps = {
  label: string;
  field: string;
  currentOrderBy: string;
  onOrderChange: (orderBy: string) => void;
};

const SortableColumnHeader = ({
  label,
  field,
  currentOrderBy,
  onOrderChange,
}: ColumnHeaderProps) => {
  const isAscending = currentOrderBy === field;
  const isDescending = currentOrderBy === `-${field}`;
  const isActive = isAscending || isDescending;

  const handleClick = () => {
    if (isAscending) {
      onOrderChange(`-${field}`);
    } else {
      onOrderChange(field);
    }
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-2 text-base font-semibold hover:text-emerald-400 transition-colors"
    >
      {label}
      {isActive ? (
        isAscending ? (
          <ArrowUp className="size-4 text-emerald-400" />
        ) : (
          <ArrowDown className="size-4 text-emerald-400" />
        )
      ) : (
        <ArrowUpDown className="size-4 text-slate-500" />
      )}
    </button>
  );
};

export const createColumns = (
  orderBy: string,
  onOrderChange: (orderBy: string) => void
): ColumnDef<User>[] => [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected()
            ? true
            : table.getIsSomePageRowsSelected()
            ? "indeterminate"
            : false
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Tout sélectionner"
        className="ml-4"
      />
    ),
    cell: ({ row }) => (
      <div className="pl-4 h-full">
        <span
          className={cn(
            "flex origin-center w-2 transition-transform scale-y-0 h-full bg-emerald-500 rounded-r-full absolute left-0 top-0",
            { "scale-y-100": row.getIsSelected() }
          )}
        ></span>
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Sélectionner la ligne"
        />
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: () => (
      <SortableColumnHeader
        label="Full Name"
        field="name"
        currentOrderBy={orderBy}
        onOrderChange={onOrderChange}
      />
    ),
    cell: ({ row }) => {
      return <p className="text-sm">{row.original.name}</p>;
    },
  },
  {
    accessorKey: "email",
    header: () => <p className="text-base">Email</p>,
    cell: ({ row }) => {
      return (
        <p
          className={cn(
            "text-sm",
            row.original.emailVerified ? "text-green-500" : "text-red-500"
          )}
        >
          {row.original.email}
        </p>
      );
    },
  },
  {
    accessorKey: "phoneNumber",
    header: () => <p className="text-base">Phone Number</p>,
    cell: ({ row }) => {
      return (
        <p
          className={cn(
            "text-sm",
            row.original.phoneNumberVerified ? "text-green-500" : "text-red-500"
          )}
        >
          {row.original.phoneNumber ?? "N/A"}
        </p>
      );
    },
  },
  {
    accessorKey: "role",
    header: () => <p className="text-base">Role</p>,
    cell: ({ row }) => {
      return (
        <p className="text-sm">
          {row.original.role == "COMPANY" ? "Company" : "Influencer"}
        </p>
      );
    },
  },
  {
    accessorKey: "isActive",
    header: () => <div className="text-base">Active</div>,
    cell: ({ row }) => {
      return (
        <div>
          {row.original.isVerifyByAdmin ? (
            <CheckCircle2 className="size-5 text-emerald-400" />
          ) : (
            <Ban className="size-5 text-rose-400" />
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "created",
    header: () => (
      <SortableColumnHeader
        label="Created At"
        field="created"
        currentOrderBy={orderBy}
        onOrderChange={onOrderChange}
      />
    ),
    cell: ({ row }) => {
      return (
        <div className="text-sm">
          {formatDate(new Date(row.original.createdAt!), "dd-MM-yyyy HH:mm")}
        </div>
      );
    },
  },
  {
    id: "actions",
    header: () => <div>Actions</div>,
    cell: ({ row }) => {
      //   return <ActionsButtons data={row.original} />;
    },
  },
];
