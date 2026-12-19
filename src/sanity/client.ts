import { createClient } from "@sanity/client";

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "ealudk4o";

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

// Pinned Sanity API version
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-11-12";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  perspective: "published",
});
