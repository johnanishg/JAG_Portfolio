import type { CSSProperties } from "react";
import type { Accent } from "@/content/profile";

/** Exposes an accent colour to CSS as `var(--accent)`. */
export function accentVar(accent: Accent): CSSProperties {
  return { "--accent": `var(--${accent})` } as CSSProperties;
}
