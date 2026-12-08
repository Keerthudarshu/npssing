// sanity.config.js
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
// If you haven't created a schema index yet, we will define schema types inline or import them
import event from "./app/sanity/schemaTypes/event"; // Adjust path to where you saved event.js
import gallery from "./app/sanity/schemaTypes/gallery";

export default defineConfig({
  name: "default",
  title: "School Website Admin",

  projectId: process.env.NEXT_PUBLIC_PROJECT_ID, // <--- REPLACE THIS
  dataset: "production",

  // IMPORTANT: This tells Sanity it lives at this URL
  basePath: "/studio",

  plugins: [structureTool()],

  schema: {
    types: [event, gallery], // Add your 'event' schema here
  },
});
