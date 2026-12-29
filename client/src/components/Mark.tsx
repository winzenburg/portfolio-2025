import { Check, TriangleAlert, X } from "lucide-react";

/** Inline marks that sit in running text. The words beside them carry the meaning. */
const MARK = "inline-block size-[1.1em] shrink-0 align-[-0.15em]";

export function Yes() {
  return <Check className={MARK} strokeWidth={2.5} aria-hidden="true" />;
}

export function No() {
  return <X className={MARK} strokeWidth={2.5} aria-hidden="true" />;
}

export function Caution() {
  return (
    <TriangleAlert className={MARK} strokeWidth={2.25} aria-hidden="true" />
  );
}
