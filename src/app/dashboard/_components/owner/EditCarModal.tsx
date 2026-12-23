"use client";

import { useState } from "react";
import { Pencil, LoaderCircle } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Car, RentalType } from "../../../../../typescript/main";
import { updateMyCar } from "@/lib/action/cars/edit-owner";

type Props = {
  car: Car;
  onUpdated: () => void;
};

export default function EditCarModal({ car, onUpdated }: Props) {
  const [open, setOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const [formData, setFormData] = useState({
    name: car.name ?? "",
    brand: car.brand ?? "",
    model: car.model ?? "",
    year: String(car.year ?? 2023),
    category: car.category ?? "Sedan",
    registrationNumber: car.registrationNumber ?? "",
    transmission: car.transmission ?? "Automatic",
    fuelType: car.fuelType ?? "Petrol",
    seats: String(car.seats ?? 5),
    location: car.location ?? "",
    rentalPrice: String(car.rentalPrice ?? ""),
    rentalType: car.rentalType ?? "Daily",
    condition: car.condition ?? "Good",
    carImage: car.carImage ?? "",
    description: car.description ?? "",
    rentalTermsAndConditions: car.rentalTermsAndConditions ?? "",
    ownerName: car.ownerInformation?.name ?? "",
    ownerPhone: car.ownerInformation?.phone ?? "",
    ownerAddress: car.ownerInformation?.address ?? "",
  });

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleUpdate = async () => {
    if (!formData.name.trim()) {
      toast.error("Car name is required");
      return;
    }

    const rentalPrice = Number(formData.rentalPrice);
    if (!Number.isFinite(rentalPrice) || rentalPrice <= 0) {
      toast.error("Enter a valid rental price");
      return;
    }

    try {
      setIsUpdating(true);

      await updateMyCar(car._id, {
        name: formData.name.trim(),
        brand: formData.brand.trim(),
        model: formData.model.trim(),
        year: Number(formData.year),
        category: formData.category.trim(),
        registrationNumber: formData.registrationNumber.trim().toUpperCase(),
        transmission: formData.transmission.trim(),
        fuelType: formData.fuelType.trim(),
        seats: Number(formData.seats),
        location: formData.location.trim(),
        rentalPrice,
        rentalType: formData.rentalType as RentalType,
        condition: formData.condition.trim(),
        carImage: formData.carImage.trim(),
        description: formData.description.trim(),
        rentalTermsAndConditions: formData.rentalTermsAndConditions.trim(),
        ownerInformation: {
          name: formData.ownerName.trim(),
          phone: formData.ownerPhone.trim(),
          address: formData.ownerAddress.trim(),
        },
      });

      toast.success(
        car.status === "Approved"
          ? "Car updated. It is now pending admin approval."
          : "Car updated successfully."
      );
      setOpen(false);
      onUpdated();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update car");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <>
      <Button
        size="icon"
        variant="ghost"
        onClick={() => setOpen(true)}
        title="Edit car"
        aria-label="Edit car"
      >
        <Pencil className="size-4" />
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Car Details</DialogTitle>
            <DialogDescription>
              Update your vehicle listing. Approved listings return to Pending for admin review after editing.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-2 sm:grid-cols-2">
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-medium">Listing Title</label>
              <Input
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium">Brand</label>
              <Input
                value={formData.brand}
                onChange={(e) => handleChange("brand", e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium">Model</label>
              <Input
                value={formData.model}
                onChange={(e) => handleChange("model", e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium">Year</label>
              <Input
                type="number"
                value={formData.year}
                onChange={(e) => handleChange("year", e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium">Registration Number</label>
              <Input
                value={formData.registrationNumber}
                onChange={(e) => handleChange("registrationNumber", e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium">Rental Price (BDT)</label>
              <Input
                type="number"
                value={formData.rentalPrice}
                onChange={(e) => handleChange("rentalPrice", e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium">Location</label>
              <Input
                value={formData.location}
                onChange={(e) => handleChange("location", e.target.value)}
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-medium">Car Image URL</label>
              <Input
                value={formData.carImage}
                onChange={(e) => handleChange("carImage", e.target.value)}
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-medium">Description</label>
              <Textarea
                rows={3}
                value={formData.description}
                onChange={(e) => handleChange("description", e.target.value)}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)} disabled={isUpdating}>
              Cancel
            </Button>
            <Button onClick={handleUpdate} disabled={isUpdating}>
              {isUpdating ? (
                <>
                  <LoaderCircle className="mr-2 size-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
