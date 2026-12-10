import { existsSync } from "node:fs";
import { join } from "node:path";

/** Returns the public path (e.g. "/images/logo.png") only if the file exists in /public, otherwise null. */
export function publicAsset(path: string | undefined): string | null {
  if (!path) return null;
  return existsSync(join(process.cwd(), "public", path)) ? path : null;
}

// Alias in case any file uses the other name.
export const publicAssetPath = publicAsset;