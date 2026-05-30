"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  rating: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  onChange?: (r: number) => void;
}

const sizes = { sm: "w-3.5 h-3.5", md: "w-4 h-4", lg: "w-5 h-5" };

export function StarRating({
  rating,
  max = 5,
  size = "md",
  interactive = false,
  onChange,
}: Props) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }, (_, i) => {
        const filled = rating > i;
        return (
          <Star
            key={i}
            className={cn(
              sizes[size],
              filled
                ? "fill-amber-400 text-amber-400"
                : "fill-slate-200 text-slate-200",
              interactive && "cursor-pointer hover:scale-110 transition-transform"
            )}
            onClick={() => interactive && onChange?.(i + 1)}
          />
        );
      })}
    </div>
  );
}
