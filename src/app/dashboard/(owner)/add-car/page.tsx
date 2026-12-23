"use client";

import { ChangeEvent, FormEvent, ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CarFront,
  UploadCloud,
  X,
  MapPin,
  UserRound,
  ClipboardList,
  ArrowLeft,
  Info,
  Loader2,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { env } from "@/config/env-config";
import type { CarFormPayload } from "../../../../../typescript/main";
import { addCar } from "@/lib/action/cars/add-car";
import { toast } from "sonner";

const categories = [
  "Sedan",
  "SUV",
  "Hatchback",
  "Coupe",
  "Luxury",
  "Convertible",
  "Van / MPV",
  "Pickup / Truck",
  "Electric / Hybrid",
];
const transmissions = ["Automatic", "Manual"];
const fuelTypes = ["Petrol", "Diesel", "Hybrid", "Electric", "CNG"];
const rentalTypes = ["Daily", "Weekly", "Monthly"];
const conditions = ["New", "Like New", "Good", "Fair", "Used"];
const MAX_SIZE = 5 * 1024 * 1024;

const selectClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/20";

type FieldProps = {
  label: string;
  name: string;
  required?: boolean;
  options?: string[];
  textarea?: boolean;
  hint?: string;
  placeholder?: string;
  type?: string;
  min?: string;
  max?: string;
  step?: string;
  defaultValue?: string;
};

const Field = ({
  label,
  name,
  required,
  options,
  textarea,
  hint,
  defaultValue,
  ...props
}: FieldProps) => (
  <div className="space-y-2">
    <Label htmlFor={name}>
      {label} {required && <span className="text-destructive">*</span>}
    </Label>

    {options ? (
      <select
        id={name}
        name={name}
        defaultValue={defaultValue ?? ""}
        required={required}
        className={selectClass}
      >
        <option value="" disabled>
          Select {label.toLowerCase()}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    ) : textarea ? (
      <Textarea
        id={name}
        name={name}
        defaultValue={defaultValue}
        required={required}
        rows={4}
        className="resize-y"
        {...props}
      />
    ) : (
      <Input id={name} name={name} defaultValue={defaultValue} required={required} {...props} />
    )}

    {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
  </div>
);

const Row = ({ children }: { children: ReactNode }) => (
  <div className="grid gap-5 sm:grid-cols-2">{children}</div>
);

const Section = ({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  children: ReactNode;
}) => (
  <Card className="border-border/70 shadow-none">
    <CardHeader>
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
          <Icon className="size-5" />
        </div>
        <div>
          <CardTitle className="text-base">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
      </div>
    </CardHeader>
    <Separator />
    <CardContent className="space-y-5 pt-6">{children}</CardContent>
  </Card>
);

export default function AddCarPage() {
  const router = useRouter();
  const [preview, setPreview] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview]
  );

  const removeImage = () => {
    setPreview(null);
    setImageUrl(null);
    setError("");
  };

  const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_SIZE) {
      setError("Image must be 5MB or smaller.");
      event.target.value = "";
      return;
    }

    setPreview(URL.createObjectURL(file));
    setImageUrl(null);
    setError("");
    setUploading(true);

    try {
      const body = new FormData();
      body.append("image", file);
      const res = await fetch(
        `https://api.imgbb.com/1/upload?key=${env.NEXT_PUBLIC_IMAGEBB_API_KEY}`,
        { method: "POST", body }
      );
      const json = await res.json();

      if (!res.ok || !json.success) throw new Error(json.error?.message || "Image upload failed");

      setImageUrl(json.data.url);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Image upload failed");
      setPreview(null);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (uploading || submitting) return;

    if (!imageUrl) {
      setError("Please upload a car image.");
      return;
    }

    try {
      setSubmitting(true);
      const fd = new FormData(event.currentTarget);

      const payload: CarFormPayload = {
        name: String(fd.get("name") || "").trim(),
        brand: String(fd.get("brand") || "").trim(),
        model: String(fd.get("model") || "").trim(),
        year: Number(fd.get("year")),
        category: String(fd.get("category") || "").trim(),
        registrationNumber: String(fd.get("registrationNumber") || "").trim().toUpperCase(),
        transmission: String(fd.get("transmission") || "").trim(),
        fuelType: String(fd.get("fuelType") || "").trim(),
        seats: Number(fd.get("seats")),
        doors: Number(fd.get("doors") || 4),
        mileage: Number(fd.get("mileage") || 0),
        color: String(fd.get("color") || "").trim(),
        condition: String(fd.get("condition") || "Good").trim(),
        description: String(fd.get("description") || "").trim(),
        location: String(fd.get("location") || "").trim(),
        rentalPrice: Number(fd.get("rentalPrice")),
        rentalType: String(fd.get("rentalType") || "Daily") as CarFormPayload["rentalType"],
        carImage: imageUrl,
        gallery: [],
        rentalTermsAndConditions: String(fd.get("rentalTermsAndConditions") || "").trim(),
        ownerInformation: {
          name: String(fd.get("ownerInformation.name") || "").trim(),
          phone: String(fd.get("ownerInformation.phone") || "").trim(),
          address: String(fd.get("ownerInformation.address") || "").trim(),
        },
      };

      const result = await addCar(payload);
      if (!result.success) {
        toast.error(result.message || "Failed to add car.");
        return;
      }

      toast.success("Car listed successfully! Pending admin approval.");
      router.push("/dashboard/my-cars");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to add car.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
            <CarFront className="size-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Add Car</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              List your vehicle and make it available for rent on DriveFlow.
            </p>
          </div>
        </div>

        <Button variant="outline" onClick={() => router.push("/dashboard/my-cars")}>
          <ArrowLeft className="mr-2 size-4" />
          Back to My Cars
        </Button>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-brand/20 bg-brand/5 p-4">
        <Info className="mt-0.5 size-5 shrink-0 text-brand" />
        <p className="text-sm leading-6 text-muted-foreground">
          Provide accurate vehicle specifications, registration details, and pricing. New listings default to Pending until reviewed by an administrator.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Section
          icon={CarFront}
          title="Vehicle Information"
          description="Core specifications and registration details."
        >
          <Field
            label="Listing Title"
            name="name"
            placeholder="e.g. Toyota Corolla Altis 2023"
            required
          />
          <Row>
            <Field label="Brand" name="brand" placeholder="e.g. Toyota" required />
            <Field label="Model" name="model" placeholder="e.g. Corolla Altis" required />
          </Row>
          <Row>
            <Field
              label="Model Year"
              name="year"
              type="number"
              min="1980"
              max={String(new Date().getFullYear() + 1)}
              placeholder="e.g. 2023"
              required
            />
            <Field
              label="Registration Number"
              name="registrationNumber"
              placeholder="e.g. DHAKA-GA-12-3456"
              hint="Must be unique across the platform."
              required
            />
          </Row>
          <Row>
            <Field label="Category" name="category" options={categories} required />
            <Field label="Condition" name="condition" options={conditions} required />
          </Row>
          <Row>
            <Field label="Transmission" name="transmission" options={transmissions} required />
            <Field label="Fuel Type" name="fuelType" options={fuelTypes} required />
          </Row>
          <Row>
            <Field
              label="Seats"
              name="seats"
              type="number"
              min="1"
              max="60"
              defaultValue="5"
              required
            />
            <Field
              label="Doors"
              name="doors"
              type="number"
              min="1"
              max="8"
              defaultValue="4"
            />
          </Row>
          <Row>
            <Field
              label="Mileage (km)"
              name="mileage"
              type="number"
              min="0"
              defaultValue="0"
            />
            <Field label="Color" name="color" placeholder="e.g. Pearl White" />
          </Row>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Input
              id="status"
              name="status"
              value="Pending"
              readOnly
              className="cursor-not-allowed bg-muted font-medium text-muted-foreground"
            />
          </div>
          <Field
            label="Description"
            name="description"
            textarea
            required
            placeholder="Describe vehicle features, comfort, AC, luggage space, and rules..."
          />
        </Section>

        <Section
          icon={UploadCloud}
          title="Car Photo"
          description="Upload a clear photo of your vehicle."
        >
          <div className="space-y-2">
            <Label>
              Car Image <span className="text-destructive">*</span>
            </Label>

            {preview ? (
              <div className="relative overflow-hidden rounded-xl border border-border bg-muted/30">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={preview} alt="Car preview" className="max-h-80 w-full object-contain" />

                {uploading && (
                  <div className="absolute inset-0 flex items-center justify-center gap-2 bg-background/70 text-sm font-medium">
                    <Loader2 className="size-4 animate-spin" />
                    Uploading...
                  </div>
                )}

                <Button
                  type="button"
                  size="icon"
                  variant="destructive"
                  className="absolute right-3 top-3 size-8 rounded-full"
                  onClick={removeImage}
                  disabled={uploading}
                  aria-label="Remove image"
                >
                  <X className="size-4" />
                </Button>
              </div>
            ) : (
              <div className="group relative flex min-h-56 flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 px-5 py-8 text-center transition-all hover:border-brand/50 hover:bg-muted/60">
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  className="absolute inset-0 z-10 cursor-pointer opacity-0"
                />

                <div className="pointer-events-none flex flex-col items-center">
                  <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-brand/10 text-brand transition-transform group-hover:scale-110">
                    <UploadCloud className="size-7" />
                  </div>
                  <p className="text-sm font-semibold text-foreground">
                    Drag and drop your car image here
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    or <span className="font-medium text-brand underline underline-offset-4">browse files</span>
                  </p>
                  <p className="mt-4 text-xs text-muted-foreground">PNG, JPG or WEBP — max 5MB</p>
                </div>
              </div>
            )}

            {error && <p className="text-sm text-destructive">{error}</p>}
          </div>
        </Section>

        <Section
          icon={ClipboardList}
          title="Rental Pricing"
          description="Set your rental rate and billing interval."
        >
          <Row>
            <Field
              label="Rental Price (BDT)"
              name="rentalPrice"
              type="number"
              min="1"
              step="0.01"
              placeholder="e.g. 4500"
              required
            />
            <Field label="Rental Type" name="rentalType" options={rentalTypes} required />
          </Row>
        </Section>

        <Section
          icon={MapPin}
          title="Pickup Location"
          description="Where is this vehicle available for pickup?"
        >
          <Field
            label="Location"
            name="location"
            placeholder="e.g. Gulshan 2, Dhaka"
            required
          />
        </Section>

        <Section
          icon={UserRound}
          title="Owner Contact Information"
          description="Contact details shown to verified renters."
        >
          <Row>
            <Field
              label="Owner Name"
              name="ownerInformation.name"
              placeholder="Enter owner name"
              required
            />
            <Field
              label="Phone Number"
              name="ownerInformation.phone"
              type="tel"
              placeholder="+880 1XXXXXXXXX"
              required
            />
          </Row>
          <Field
            label="Owner Address"
            name="ownerInformation.address"
            placeholder="Enter pickup/garage address"
          />
        </Section>

        <Section
          icon={ClipboardList}
          title="Rental Terms & Conditions"
          description="Specify driver requirements, fuel policy, and return rules."
        >
          <Field
            label="Terms & Conditions"
            name="rentalTermsAndConditions"
            textarea
            required
            placeholder="Write your rental rules, license requirements, fuel policy, and return conditions..."
          />
        </Section>

        <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-end">
          <Button type="button" variant="outline" onClick={() => router.push("/dashboard/my-cars")}>
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={uploading || submitting}
            className="bg-brand text-brand-foreground hover:bg-brand/90"
          >
            {submitting ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <CarFront className="mr-2 size-4" />
                Add Car
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
