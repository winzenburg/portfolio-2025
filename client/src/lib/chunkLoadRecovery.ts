/**
 * One-shot recovery when a tab left open across a deploy tries to load a
 * stale Vite chunk. sessionStorage prevents reload loops when the failure
 * survives a single refresh.
 */

const CHUNK_RELOAD_KEY = "vite-chunk-reload";

export function isChunkLoadError(error: unknown): boolean {
  if (!(error instanceof Error)) {
    return false;
  }
  const message = error.message.toLowerCase();
  return (
    message.includes("failed to fetch dynamically imported module") ||
    message.includes("error loading dynamically imported module") ||
    message.includes("importing a module script failed") ||
    message.includes("loading chunk") ||
    message.includes("loading css chunk") ||
    error.name === "ChunkLoadError"
  );
}

export function tryReloadOnceForChunkError(): boolean {
  try {
    if (sessionStorage.getItem(CHUNK_RELOAD_KEY) === "1") {
      return false;
    }
    sessionStorage.setItem(CHUNK_RELOAD_KEY, "1");
    window.location.reload();
    return true;
  } catch {
    return false;
  }
}

export function clearChunkReloadGuard(): void {
  try {
    sessionStorage.removeItem(CHUNK_RELOAD_KEY);
  } catch {
    // sessionStorage unavailable (private mode quirks); ignore
  }
}
