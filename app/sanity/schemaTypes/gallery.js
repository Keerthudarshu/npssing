import { defineField, defineType } from "sanity";

export default defineType({
  name: "gallery",
  title: "Gallery",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Event Title", type: "string" }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
    }),
    defineField({ name: "date", title: "Date", type: "date" }),
    defineField({ name: "description", title: "Description", type: "text" }),
    defineField({
      name: "images", // Keep original name so existing images don't disappear
      title: "Gallery Images & Videos",
      type: "array",
      of: [
        { type: "image", options: { hotspot: true } },
        {
          type: "object",
          name: "videoFile",
          title: "Video Upload",
          fields: [
            {
              name: "video",
              type: "file",
              title: "Upload Video",
              options: { accept: "video/*" },
            },
          ],
        },
      ],
    }),
  ],
});
