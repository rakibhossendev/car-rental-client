import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  CalendarDays,
  ArrowUpRight,
  ImageIcon,
  Users,
  Fuel,
  Settings2,
} from "lucide-react";
import type { Car } from "../../../../../typescript/main";

type CarCardProps = {
  car: Car;
  detailsHref?: string;
};

export default function CarCard({ car, detailsHref }: CarCardProps) {
  const detailsLink = detailsHref ?? `/cars/${car._id}`;
  const imageSrc = car.carImage?.trim() || car.gallery?.[0]?.trim() || "";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg">
      {/* Image */}
      <div className="relative flex h-52 items-center justify-center overflow-hidden bg-muted">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={car.name}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <ImageIcon className="size-10" />
            <span className="text-xs">No image available</span>
          </div>
        )}

        {/* Year badge */}
        <div className="absolute right-3 top-3">
          <span className="rounded-full border border-white/20 bg-black/55 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
            {car.year}
          </span>
        </div>

        {/* Category badge */}
        <div className="absolute bottom-3 left-3">
          <span className="rounded-lg border border-white/20 bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
            {car.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
        <div className="space-y-3">
          <div>
            <h3 className="line-clamp-1 text-lg font-bold text-foreground transition group-hover:text-brand">
              {car.name}
            </h3>
            <p className="text-xs text-muted-foreground">
              {car.brand} {car.model}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 rounded-xl border border-border/60 bg-secondary/40 p-2.5 text-xs text-muted-foreground">
            <span className="flex items-center gap-1 truncate">
              <Settings2 className="size-3.5 shrink-0 text-brand" />
              {car.transmission}
            </span>
            <span className="flex items-center gap-1 truncate">
              <Fuel className="size-3.5 shrink-0 text-brand" />
              {car.fuelType}
            </span>
            <span className="flex items-center gap-1 truncate">
              <Users className="size-3.5 shrink-0 text-brand" />
              {car.seats} Seats
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4 shrink-0" />
            <span className="truncate">{car.location}</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border/60 pt-4">
          <div>
            <p className="text-xl font-bold text-foreground">
              ৳{Number(car.rentalPrice).toLocaleString("en-BD")}
            </p>
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <CalendarDays className="size-3.5" />
              per {car.rentalType}
            </p>
          </div>

          <Link
            href={detailsLink}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-brand-foreground shadow-sm transition hover:brightness-95"
          >
            View Details
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
