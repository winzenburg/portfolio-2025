import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Kept so existing call sites compile. Fills are no longer applied. */
export const CHIP_TONES = {
  sun: "",
  aqua: "",
  blush: "",
  cream: "",
  apricot: "",
  paper: "",
} as const;

export type ChipTone = keyof typeof CHIP_TONES;

interface ChipProps extends ComponentProps<"button"> {
  tone?: ChipTone;
  selected?: boolean;
}

/**
 * Quiet filter tag. Selected state is a filled chip plus aria-pressed,
 * so it does not depend on color alone.
 */
export function Chip({
  selected = false,
  className,
  type = "button",
  tone: _tone,
  ...props
}: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(
        "studio-chip inline-flex min-h-9 items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors duration-200",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
      {...props}
    />
  );
}

interface ChipLabelProps extends ComponentProps<"span"> {
  tone?: ChipTone;
}

/** Small uppercase category label.  */
export function ChipLabel({ className, tone: _tone, ...props }: ChipLabelProps) {
  return (
    <span
      className={cn(
        "text-xs font-semibold uppercase tracking-[0.1em] text-clay",
        className,
      )}
      {...props}
    />
  );
}
