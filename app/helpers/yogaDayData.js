// Helper to provide Yoga Day 2025–26 photograph from public/assets/yogaa/

export const YOGA_DAY_PHOTOS = [
  {
    _key: "yogaa1",
    _type: "image",
    src: "/assets/yogaa/yogaa1.jpg",
    url: "/assets/yogaa/yogaa1.jpg",
    alt: "Yoga Day 2025-26 photograph 1",
  },
];

export function isYogaDay2025Event(event) {
  if (!event) return false;
  const slug =
    typeof event.slug === "string" ? event.slug : event.slug?.current;
  if (slug === "yoga-day") return true;
  if (
    typeof event.title === "string" &&
    event.title.toLowerCase().includes("yoga day") &&
    (event.date?.startsWith("2025") || event.date?.startsWith("2026"))
  ) {
    return true;
  }
  return false;
}

export function attachYogaDayPhotos(event) {
  if (!event || !isYogaDay2025Event(event)) return event;

  const existingImages = Array.isArray(event.images) ? event.images : [];
  const existingKeys = new Set(
    existingImages.map((img) => img.src || img.url || img._key)
  );

  const photosToAdd = YOGA_DAY_PHOTOS.filter(
    (photo) => !existingKeys.has(photo.src) && !existingKeys.has(photo._key)
  );

  return {
    ...event,
    images: [...existingImages, ...photosToAdd],
  };
}
