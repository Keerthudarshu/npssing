import { createClient } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";

const projectId = process.env.NEXT_PUBLIC_PROJECT_ID;

export const client = projectId
  ? createClient({
      projectId,
      dataset: "production",
      apiVersion: "2024-01-01",
      useCdn: true,
    })
  : {
      fetch: async (query = "") => (String(query).includes("[0]") ? null : []),
    };

const builder = projectId ? createImageUrlBuilder(client) : null;

export function urlFor(source) {
  if (!source) {
    return { url: () => "" };
  }
  if (typeof source === "string") {
    return { url: () => source };
  }
  if (source.src) {
    return { url: () => source.src };
  }
  if (source.url && !source.asset) {
    return { url: () => source.url };
  }
  try {
    return builder ? builder.image(source) : { url: () => "" };
  } catch {
    return { url: () => source.url || source.src || "" };
  }
}
