// Helper to provide the Annual Day 2024–25 photographs from public/assets/annualday/

export const ANNUAL_DAY_PHOTOS = [
  {
    _key: "annual1",
    _type: "image",
    src: "/assets/annualday/annual1.JPG",
    url: "/assets/annualday/annual1.JPG",
    alt: "Annual Day 2024-25 photograph 1",
  },
  {
    _key: "annual2",
    _type: "image",
    src: "/assets/annualday/annual2.JPG",
    url: "/assets/annualday/annual2.JPG",
    alt: "Annual Day 2024-25 photograph 2",
  },
  {
    _key: "annual3",
    _type: "image",
    src: "/assets/annualday/annual3.JPG",
    url: "/assets/annualday/annual3.JPG",
    alt: "Annual Day 2024-25 photograph 3",
  },
  {
    _key: "annual4",
    _type: "image",
    src: "/assets/annualday/annual4.JPG",
    url: "/assets/annualday/annual4.JPG",
    alt: "Annual Day 2024-25 photograph 4",
  },
  {
    _key: "annual6",
    _type: "image",
    src: "/assets/annualday/annual6.JPG",
    url: "/assets/annualday/annual6.JPG",
    alt: "Annual Day 2024-25 photograph 6",
  },
];

export const ANNUAL_DAY_NEW_PHOTOS = [
  {
    _key: "annuals1",
    _type: "image",
    src: "/assets/annual/annuals1.JPG",
    url: "/assets/annual/annuals1.JPG",
    alt: "Annual Day 2024-25 photograph 9",
  },
  {
    _key: "annuals2",
    _type: "image",
    src: "/assets/annual/annuals2.JPG",
    url: "/assets/annual/annuals2.JPG",
    alt: "Annual Day 2024-25 photograph 10",
  },
  {
    _key: "annuals3",
    _type: "image",
    src: "/assets/annual/annuals3.JPG",
    url: "/assets/annual/annuals3.JPG",
    alt: "Annual Day 2024-25 photograph 11",
  },
  {
    _key: "annuals4",
    _type: "image",
    src: "/assets/annual/annuals4.JPG",
    url: "/assets/annual/annuals4.JPG",
    alt: "Annual Day 2024-25 photograph 12",
  },
  {
    _key: "annuals5",
    _type: "image",
    src: "/assets/annual/annuals5.JPG",
    url: "/assets/annual/annuals5.JPG",
    alt: "Annual Day 2024-25 photograph 13",
  },
  {
    _key: "annuals6",
    _type: "image",
    src: "/assets/annual/annuals6.JPG",
    url: "/assets/annual/annuals6.JPG",
    alt: "Annual Day 2024-25 photograph 14",
  },
  {
    _key: "annuals7",
    _type: "image",
    src: "/assets/annual/annuals7.JPG",
    url: "/assets/annual/annuals7.JPG",
    alt: "Annual Day 2024-25 photograph 15",
  },
  {
    _key: "annuals8",
    _type: "image",
    src: "/assets/annual/annuals8.JPG",
    url: "/assets/annual/annuals8.JPG",
    alt: "Annual Day 2024-25 photograph 16",
  },
  {
    _key: "annuals9",
    _type: "image",
    src: "/assets/annual/annuals9.JPG",
    url: "/assets/annual/annuals9.JPG",
    alt: "Annual Day 2024-25 photograph 17",
  },
  {
    _key: "annuals10",
    _type: "image",
    src: "/assets/annual/annuals10.JPG",
    url: "/assets/annual/annuals10.JPG",
    alt: "Annual Day 2024-25 photograph 18",
  },
];

export function isAnnualDayEvent(event) {
  if (!event) return false;
  const slug =
    typeof event.slug === "string" ? event.slug : event.slug?.current;
  if (slug === "annual-day-2024-25") return true;
  if (
    typeof event.title === "string" &&
    event.title.toLowerCase().includes("annual day") &&
    event.title.includes("2024")
  ) {
    return true;
  }
  return false;
}

export function attachAnnualDayPhotos(event, { forAlbum = false } = {}) {
  if (!event || !isAnnualDayEvent(event)) return event;

  const existingImages = Array.isArray(event.images) ? event.images : [];
  const existingKeys = new Set(
    existingImages.map((img) => img.src || img.url || img._key)
  );

  const previewPhotosToAdd = ANNUAL_DAY_PHOTOS.filter(
    (photo) => !existingKeys.has(photo.src) && !existingKeys.has(photo._key)
  );

  const imagesWithPreview = [...existingImages, ...previewPhotosToAdd];

  if (!forAlbum) {
    return {
      ...event,
      images: imagesWithPreview,
    };
  }

  const keysAfterPreview = new Set(
    imagesWithPreview.map((img) => img.src || img.url || img._key)
  );

  const newAlbumPhotosToAdd = ANNUAL_DAY_NEW_PHOTOS.filter(
    (photo) => !keysAfterPreview.has(photo.src) && !keysAfterPreview.has(photo._key)
  );

  return {
    ...event,
    images: [...imagesWithPreview, ...newAlbumPhotosToAdd],
  };
}
