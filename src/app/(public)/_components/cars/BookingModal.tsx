"use client";

import { FormEvent, useEffect, useState, type ReactNode } from "react";
import {
  CalendarDays,
  CarFront,
  MapPin,
  Phone,
  FileText,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createStripePayment } from "@/lib/action/payment/stripePayment";
import { checkCarAvailability } from "@/lib/action/cars/check-availability";
import { toast } from "sonner";

interface BookingModalProps {
  carId: string;
  carName: string;
  rentalPrice: number;
  rentalType: string;
  trigger?: ReactNode;
}

export default function BookingModal({
  carId,
  carName,
  rentalPrice,
  rentalType,
  trigger,
}: BookingModalProps) {
  const [open, setOpen] = useState(false);
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [checkingAvailability, setCheckingAvailability] = useState(false);
  const [availabilityStatus, setAvailabilityStatus] = useState<{
    available: boolean;
    message: string;
  } | null>(null);

  const getRentalDuration = () => {
    if (!pickupDate || !returnDate) return 0;

    const start = new Date(`${pickupDate}T00:00:00`);
    const end = new Date(`${returnDate}T00:00:00`);
    const difference = end.getTime() - start.getTime();
    if (difference < 0) return 0;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24)) + 1;
    if (rentalType === "Daily") return days;
    if (rentalType === "Weekly") return Math.ceil(days / 7);
    if (rentalType === "Monthly") return Math.ceil(days / 30);
    return 0;
  };

  const duration = getRentalDuration();
  const totalPrice = rentalPrice * duration;

  useEffect(() => {
    if (!pickupDate || !returnDate || duration <= 0) {
      return;
    }

    let cancelled = false;
    const verifyDates = async () => {
      try {
        setCheckingAvailability(true);
        const res = await checkCarAvailability(carId, pickupDate, returnDate);
        if (cancelled) return;
        setAvailabilityStatus({
          available: res.available,
          message: res.available
            ? "Selected dates are available for booking."
            : "This car is already reserved for overlapping dates.",
        });
      } catch (err) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : "Could not verify dates";
        setAvailabilityStatus({ available: false, message: msg });
      } finally {
        if (!cancelled) setCheckingAvailability(false);
      }
    };

    verifyDates();
    return () => {
      cancelled = true;
    };
  }, [carId, pickupDate, returnDate, duration]);

  const effectiveAvailability =
    pickupDate && returnDate && duration > 0 ? availabilityStatus : null;

  const handleSubmitPayment = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isLoading) return;

    if (effectiveAvailability && !effectiveAvailability.available) {
      toast.error(effectiveAvailability.message);
      return;
    }

    setIsLoading(true);

    try {
      const formData = new FormData(event.currentTarget);
      const contactNumber = String(formData.get("contactNumber") ?? "").trim();
      const pickupLocation = String(formData.get("pickupLocation") ?? "").trim();
      const notes = String(formData.get("notes") ?? "").trim();

      const result = await createStripePayment({
        carId,
        pickupDate,
        returnDate,
        contactNumber,
        pickupLocation,
        notes,
      });

      window.location.href = result.checkoutUrl;
    } catch (error) {
      console.error("Payment initialization error:", error);
      const msg = error instanceof Error ? error.message : "Payment initialization error";
      toast.error(msg);
      setIsLoading(false);
    }
  };

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <>
      <div onClick={() => setOpen(true)}>{trigger}</div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[520px]">
          <DialogHeader>
            <DialogTitle className="text-xl">Book This Car</DialogTitle>
            <DialogDescription>
              Select your pickup and return dates to reserve this vehicle.
            </DialogDescription>
          </DialogHeader>

          {/* Car Summary */}
          <div className="flex items-center justify-between gap-3 rounded-xl border bg-muted/40 p-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-background">
                <CarFront className="size-5 text-brand" />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{carName}</p>
                <p className="text-xs text-muted-foreground">
                  ৳{rentalPrice.toLocaleString("en-BD")} / {rentalType}
                </p>
              </div>
            </div>

            <div className="shrink-0 text-right">
              <p className="text-lg font-bold text-brand">
                ৳{totalPrice.toLocaleString("en-BD")}
              </p>
              <p className="text-xs text-muted-foreground">
                {duration} {rentalType.toLowerCase()}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmitPayment} className="space-y-5">
            {/* Rental Dates */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <CalendarDays className="size-4 text-brand" />
                <h3 className="text-sm font-semibold">Rental Period</h3>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="pickupDate">Pickup Date</Label>
                  <Input
                    id="pickupDate"
                    name="pickupDate"
                    type="date"
                    min={todayStr}
                    value={pickupDate}
                    onChange={(event) => setPickupDate(event.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="returnDate">Return Date</Label>
                  <Input
                    id="returnDate"
                    name="returnDate"
                    type="date"
                    min={pickupDate || todayStr}
                    value={returnDate}
                    onChange={(event) => setReturnDate(event.target.value)}
                    required
                  />
                </div>
              </div>

              {checkingAvailability && (
                <p className="flex items-center gap-2 text-xs text-muted-foreground">
                  <LoaderCircle className="size-3.5 animate-spin" />
                  Checking vehicle availability...
                </p>
              )}

              {!checkingAvailability && effectiveAvailability && (
                <div
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium ${
                    effectiveAvailability.available
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      : "border-destructive/30 bg-destructive/10 text-destructive"
                  }`}
                >
                  {effectiveAvailability.available ? (
                    <CheckCircle2 className="size-4 shrink-0" />
                  ) : (
                    <AlertCircle className="size-4 shrink-0" />
                  )}
                  <span>{effectiveAvailability.message}</span>
                </div>
              )}
            </div>

            {/* Contact Number */}
            <div className="space-y-2">
              <Label htmlFor="contactNumber">Contact Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="contactNumber"
                  name="contactNumber"
                  type="tel"
                  placeholder="+8801XXXXXXXXX"
                  className="pl-9"
                  required
                />
              </div>
            </div>

            {/* Pickup Location */}
            <div className="space-y-2">
              <Label htmlFor="pickupLocation">Pickup / Delivery Location</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 size-4 text-muted-foreground" />
                <Textarea
                  id="pickupLocation"
                  name="pickupLocation"
                  placeholder="Enter your preferred pickup or delivery address..."
                  className="min-h-20 pl-9"
                  required
                />
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">
                Additional Notes{" "}
                <span className="text-muted-foreground">(Optional)</span>
              </Label>
              <div className="relative">
                <FileText className="absolute left-3 top-3 size-4 text-muted-foreground" />
                <Textarea
                  id="notes"
                  name="notes"
                  placeholder="Any special pickup instructions..."
                  className="min-h-20 pl-9"
                />
              </div>
            </div>

            <div className="flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                disabled={isLoading}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={
                  isLoading ||
                  checkingAvailability ||
                  (effectiveAvailability !== null && !effectiveAvailability.available)
                }
              >
                {isLoading ? (
                  <>
                    <LoaderCircle className="size-4 animate-spin" />
                    Redirecting to Stripe...
                  </>
                ) : (
                  "Proceed to Payment"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
