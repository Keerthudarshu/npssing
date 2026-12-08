import { defineField, defineType } from "sanity";

export default defineType({
  name: "event",
  title: "Event",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Event Title",
      type: "string",
    }),
    defineField({
      name: "slug",
      title: "Slug (URL)",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
    }),
    defineField({
      name: "date",
      title: "Event Date",
      type: "date",
      options: {
        dateFormat: "YYYY-MM-DD",
      },
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),
    defineField({
      name: "images", // Keeping the name 'images' so your current frontend query still works
      title: "Gallery Media (Images & Videos)",
      type: "array",
      of: [
        // Option 1: Standard Image upload
        {
          type: "image",
          options: { hotspot: true },
          title: "Image",
        },
        // Option 2: Direct Video File upload
        {
          type: "object",
          name: "videoFile",
          title: "Video File",
          fields: [
            {
              name: "video",
              type: "file",
              title: "Upload Video",
              options: {
                accept: "video/*", // Restricts selection to video files only
              },
            },
            {
              name: "caption",
              type: "string",
              title: "Video Caption",
            },
          ],
        },
      ],
      options: {
        layout: "grid",
      },
    }),
  ],
});
