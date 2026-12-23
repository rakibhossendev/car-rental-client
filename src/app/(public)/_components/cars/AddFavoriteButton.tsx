"use client";

import { useState } from "react";
import { Heart, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { addFavorite } from "@/lib/action/favorite/add-favorite";

export default function AddFavoriteButton({ carId }: { carId: string }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleAddFavorite = async () => {
    if (isLoading) return;
    try {
      setIsLoading(true);
      await addFavorite(carId);
      toast.success("Car added to favorites");
    } catch (error) {
      const msg = error instanceof Error ? error.message : "Failed to add favorite";
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className="w-full gap-2"
      disabled={isLoading}
      onClick={handleAddFavorite}
    >
      {isLoading ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <Heart className="size-4" />
      )}
      {isLoading ? "Saving..." : "Save to Favorites"}
    </Button>
  );
}
