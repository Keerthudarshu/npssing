const { createClient } = require('next-sanity');

const client = createClient({
  projectId: '2h595ime',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
});

async function run() {
  const events = await client.fetch(`*[_type == "gallery"]{
    _id,
    title,
    "slug": slug.current,
    date,
    description,
    "imageCount": count(images),
    images
  }`);

  for (const e of events) {
    console.log("-----------------------------------------");
    console.log(`Title: ${e.title}`);
    console.log(`Slug: ${e.slug}`);
    console.log(`Date: ${e.date}`);
    console.log(`Image Count: ${e.imageCount}`);
    console.log(`Description preview: ${(e.description || "").slice(0, 100)}...`);
    if (e.slug === 'kannada-rajyotsava' || (e.title && e.title.toLowerCase().includes('kannada'))) {
      console.log("Kannada Event Details:");
      console.log("Images:", JSON.stringify(e.images, null, 2));
      console.log("Full Description:", e.description);
    }
    if (e.slug === 'makara-sankranti' || (e.title && e.title.toLowerCase().includes('sankranti'))) {
      console.log("Makara Sankranti Event Details:");
      console.log("Images count:", (e.images || []).length);
      console.log("Full Description:", e.description);
    }
  }
}

run().catch(console.error);
