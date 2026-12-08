// Helper to provide the Karnataka Rajyotsava Celebration 2026 data and photographs

export const KANNADA_PREVIEW_PHOTOS = [
  {
    _key: "kannada20",
    _type: "image",
    src: "/assets/kannada/kannada20.png",
    url: "/assets/kannada/kannada20.png",
    alt: "Karnataka Rajyotsava Celebration 2026 - Banner",
  },
  {
    _key: "kannada21",
    _type: "image",
    src: "/assets/kannada/kannada21.png",
    url: "/assets/kannada/kannada21.png",
    alt: "Karnataka Rajyotsava Celebration 2026 photograph 2",
  },
  {
    _key: "kannada22",
    _type: "image",
    src: "/assets/kannada/kannada22.png",
    url: "/assets/kannada/kannada22.png",
    alt: "Karnataka Rajyotsava Celebration 2026 photograph 3",
  },
  {
    _key: "kannada23",
    _type: "image",
    src: "/assets/kannada/kannada23.png",
    url: "/assets/kannada/kannada23.png",
    alt: "Karnataka Rajyotsava Celebration 2026 photograph 4",
  },
];

export const KANNADA_ADDITIONAL_PHOTOS = Array.from({ length: 19 }, (_, i) => ({
  _key: `kannada${i + 1}`,
  _type: "image",
  src: `/assets/kannada/kannada${i + 1}.png`,
  url: `/assets/kannada/kannada${i + 1}.png`,
  alt: `Karnataka Rajyotsava Celebration 2026 photograph ${i + 5}`,
}));

export const KANNADA_ALL_23_PHOTOS = [
  ...KANNADA_PREVIEW_PHOTOS,
  ...KANNADA_ADDITIONAL_PHOTOS,
];

export const KANNADA_RAJYOTSAVA_WRITEUP = `Academic Year 2026-27

Karnataka Rajyotsava Celebration at National Public School, Singanayakanahalli
Celebrating the spirit, heritage and rich cultural legacy of Karnataka
“ಕನ್ನಡವೆಂದರೆ ಬರಿಯ ನುಡಿಯಲ್ಲ, ಹಿರಿದಾದ ಸಂಸ್ಕೃತಿಯ ಜೀವನಾಡಿ!”
Kannada is not merely a language; it is the lifeline of a rich and glorious culture.

National Public School, Singanayakanahalli, celebrated Karnataka Rajyotsava with immense pride, enthusiasm and patriotic fervour on Monday, 2 November 2026, commemorating the rich heritage, vibrant traditions and glorious legacy of the state of Karnataka.

The celebration was graced by the esteemed presence of the School President, Dr. Geetha Shashikumar, Principal, Ms. Madhu Smitha Patra, DHS Academics, Ms. Anuradha Prabhakar, along with the teachers and students of the school. The programme commenced with the auspicious lighting of the ceremonial lamp, symbolising the dispelling of darkness and the ushering in of knowledge, wisdom and enlightenment.

In the spirit of celebrating the beauty of the Kannada language and fostering a deeper appreciation of Karnataka's rich cultural heritage, the Kannada Department of the school had organised a series of engaging, grade-wise activities throughout the week. These thoughtfully curated activities aimed at enriching students' understanding of Kannada language and literature while creating awareness about the state's fascinating history, traditions and cultural identity.

A significant highlight of the celebration was the felicitation of students who had actively participated in the various week-long activities. The dignitaries presented certificates of appreciation, acknowledging their enthusiasm, creativity and commendable efforts. The recognition served as a wonderful encouragement for students to take pride in their linguistic and cultural roots.

The cultural extravaganza that followed transformed the occasion into a vibrant celebration of Karnataka's artistic splendour. Students from Grades 1 to 10 showcased their remarkable talents through an eclectic array of performances, including graceful dances, engaging skits, humorous comedy dialogues, colourful fancy-dress presentations and expressive monologues. Each presentation reflected the students' creativity, confidence and deepening connection with Karnataka's cultural ethos. The performances captivated the audience and made the celebration a truly memorable and enriching experience.

The celebration culminated on a deeply patriotic and melodious note with the collective rendition of 'Naadageethe – Jaya Bharata Jananiye Tanujate', the state anthem of Karnataka. The soulful singing filled the atmosphere with a profound sense of unity, pride and reverence for the land we proudly call our own.

The celebration was not merely a tribute to the formation of Karnataka but also a meaningful reminder of the importance of preserving our language, honouring our heritage and passing our cultural legacy on to future generations.

The day beautifully echoed the spirit of Karnataka Rajyotsava — celebrating our roots, cherishing our identity and taking pride in our glorious heritage.

#KarnatakaRajyotsava #KannadaRajyotsavaNPSsinganayakanahalli #NationalPublicSchool #KannadaHabba #PrideOfKarnataka #KannadaLanguage #KannadaSahitya`;

export function isKannadaRajyotsavaEvent(event) {
  if (!event) return false;
  const slug =
    typeof event.slug === "string" ? event.slug : event.slug?.current;
  if (slug === "kannada-rajyotsava") return true;
  if (
    typeof event.title === "string" &&
    event.title.toLowerCase().includes("kannada") &&
    event.title.toLowerCase().includes("rajyotsava")
  ) {
    return true;
  }
  return false;
}

export function attachKannadaRajyotsavaData(event, { forAlbum = false } = {}) {
  if (!event || !isKannadaRajyotsavaEvent(event)) return event;

  if (!forAlbum) {
    // On the main gallery page: maintain the existing 4 preview images without altering them
    const existingImages = Array.isArray(event.images) && event.images.length > 0
      ? event.images
      : KANNADA_PREVIEW_PHOTOS;

    return {
      ...event,
      images: existingImages.slice(0, 4),
    };
  }

  // On the album page (/gallery/kannada-rajyotsava):
  // 1. Existing album banner/image (first image)
  // 2. Event heading: Karnataka Rajyotsava Celebration 2026
  // 3. Complete event description from PDF
  // 4. Divider line (handled by GalleryDetailClient)
  // 5. Photo gallery grid showing all 23 images
  return {
    ...event,
    title: "Karnataka Rajyotsava Celebration 2026",
    date: "02/11/2026",
    description: KANNADA_RAJYOTSAVA_WRITEUP,
    images: KANNADA_ALL_23_PHOTOS,
  };
}
