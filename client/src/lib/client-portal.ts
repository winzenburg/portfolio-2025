/**
 * Where clients sign in to their portal. The portal is its own app at its own address.
 *
 * The link shows only when VITE_CLIENT_PORTAL_URL is set, so this can be merged before sign-in works.
 * To turn it on: set the variable for Production in Netlify, then redeploy.
 */
export function portalUrl(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

export const CLIENT_PORTAL_URL = portalUrl(import.meta.env.VITE_CLIENT_PORTAL_URL);
export const CLIENT_PORTAL_LABEL = "Client login";
