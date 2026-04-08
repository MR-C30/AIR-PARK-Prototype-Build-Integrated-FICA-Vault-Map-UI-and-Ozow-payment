import * as React from "react";
import { cn } from "@/lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "gold";
};

export function Button({ className, variant = "default", ...props }: Props) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-airpark-purple disabled:cursor-not-allowed disabled:opacity-50",
        variant === "default" && "bg-airpark-purple text-white hover:bg-violet-800",
        variant === "gold" && "bg-airpark-gold text-airpark-ink hover:bg-yellow-400",
        variant === "outline" && "border border-airpark-purple text-airpark-purple hover:bg-violet-50",
        className
      )}
      {...props}
    />
  );
}
