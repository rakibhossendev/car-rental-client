"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, CarFront } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Car, CarStatus, PaginationMeta } from "../../../../../typescript/main";
import { updateCarStatus } from "@/lib/action/cars/update-car-status";
import CarEditDialog from "./CarEditDialog";
import DeleteCarDialog from "./DeleteCarDialog";
import PaginationBar from "@/components/ui/pagination-bar";

export default function CarsTable({
  cars,
  meta,
}: {
  cars: Car[];
  meta?: PaginationMeta;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchValue, setSearchValue] = useState(searchParams.get("search") || "");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const handleSearch = (value: string) => {
    setSearchValue(value);
    const params = new URLSearchParams(searchParams.toString());
    if (value.trim()) {
      params.set("search", value.trim());
    } else {
      params.delete("search");
    }
    params.delete("page");
    router.push(`?${params.toString()}`);
  };

  const handleStatusChange = async (carId: string, status: CarStatus) => {
    try {
      setUpdatingId(carId);
      await updateCarStatus(carId, status);
      toast.success(`Car status updated to ${status}`);
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={searchValue}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search cars by name, brand, plate, or owner..."
          className="pl-9"
        />
      </div>

      {cars.length === 0 ? (
        <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card p-8 text-center">
          <CarFront className="mb-3 size-10 text-muted-foreground/50" />
          <p className="text-base font-semibold text-foreground">No Cars Found</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Car</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Plate</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cars.map((car) => (
                <TableRow key={car._id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-foreground">{car.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {car.brand} {car.model} ({car.year})
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>{car.category}</TableCell>
                  <TableCell className="font-mono text-xs">{car.registrationNumber}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {car.ownerInformation?.name || car.ownerEmail || "N/A"}
                  </TableCell>
                  <TableCell>
                    ৳{Number(car.rentalPrice).toLocaleString()} / {car.rentalType}
                  </TableCell>
                  <TableCell>
                    <select
                      value={car.status || "Pending"}
                      disabled={updatingId === car._id}
                      onChange={(e) => handleStatusChange(car._id, e.target.value as CarStatus)}
                      aria-label={`Change status for ${car.name}`}
                      className="h-8 rounded-lg border border-border bg-background px-2 text-xs font-medium text-foreground outline-none focus:border-brand disabled:opacity-50"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <CarEditDialog car={car} onUpdated={() => router.refresh()} />
                      <DeleteCarDialog
                        carId={car._id}
                        carName={car.name}
                        onDeleted={() => router.refresh()}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <PaginationBar meta={meta} />
    </div>
  );
}
