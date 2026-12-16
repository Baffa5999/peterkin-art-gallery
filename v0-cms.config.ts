import { z } from "zod";
import { defineCollection, defineConfig } from "v0-cms/config";

export default defineConfig({
  collections: {
    artworks: defineCollection({
      label: "Artworks",
      titleField: "title",
      body: false,
      schema: z.object({
        id: z.string().regex(/^\d{2}$/),
        title: z.string().min(1),
        category: z.string().min(1),
        year: z.string().regex(/^\d{4}$/),
        image: z.string().url(),
        shape: z.enum(["portrait", "landscape"]),
        description: z.string().min(1).max(220),
        order: z.number().int().positive(),
      }),
    }),
  },
});
