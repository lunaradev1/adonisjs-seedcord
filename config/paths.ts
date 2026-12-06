import { join, resolve } from "node:path";

export const SEEDCORD_PATH = resolve(import.meta.dirname, "..", "providers", "seedcord");
export const STUBS_PATH = join(import.meta.dirname, "..", "stubs");
