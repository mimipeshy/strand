import {existsSync} from "node:fs";
import {join} from "node:path";

export function publicAssetPath(path: string | undefined): string | null {
    if (!path) return null;
    return existsSync(join(process.cwd(), "public"  , path)) ? `/${path}` : null;
}