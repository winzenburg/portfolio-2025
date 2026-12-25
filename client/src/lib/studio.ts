/** Shared surfaces: Kinetic UI's card, with the site's padding set per use. */
export const studioCard = "ds-card ds-card--default";

export const studioCardInteractive = "ds-card ds-card--interactive";

/** Index kept so call sites stay stable. Tiles share one surface. */
export function tileBackground(_index: number): string {
  return "bg-card";
}
