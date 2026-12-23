"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, Search, CarFront } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Car, PaginationMeta } from "../../../../../typescript/main";
import EditCarModal from "./EditCarModal";
import DeleteOwnerCarDialog from "./DeleteOwnerCarDialog";
import PaginationBar from "@/components/ui/pagination-bar";

type Props = {
  cars: Car[];
  meta?: PaginationMeta;
};

function getStatusBadge(status?: string) {
  switch (status) {
    case "Approved":
      return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
    case "Rejected":
      return "bg-destructive/10 text-destructive border-destructive/20";
    default:
      return "bg-amber-500/10 text-amber-600 border-amber-500/20";
  }
}

export default function MyCarsTable({ cars, meta }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchValue, setSearchValue] = useState(searchParams.get("search") || "");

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

  return (
    <div className="space-y-4">
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={searchValue}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search your cars by name, brand, or plate..."
          className="pl-9"
        />
      </div>

      {cars.length === 0 ? (
        <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card p-8 text-center">
          <CarFront className="mb-3 size-10 text-muted-foreground/50" />
          <p className="text-base font-semibold text-foreground">No Cars Listed Yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Add your first vehicle to start receiving rental bookings.
          </p>
          <Link href="/dashboard/add-car" className="mt-4">
            <Button>Add Car</Button>
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Car</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Plate</TableHead>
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
                  <TableCell>
                    ৳{Number(car.rentalPrice).toLocaleString()} / {car.rentalType}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusBadge(car.status)}>
                      {car.status || "Pending"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link href={`/dashboard/my-cars/${car._id}`}>
                        <Button size="icon" variant="ghost" title="View car" aria-label="View car">
                          <Eye className="size-4" />
                        </Button>
                      </Link>
                      <EditCarModal car={car} onUpdated={() => router.refresh()} />
                      <DeleteOwnerCarDialog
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
