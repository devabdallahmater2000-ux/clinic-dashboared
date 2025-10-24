import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().min(1, "Name is required").max(50, "Name too long"),
  description: z
    .string()
    .min(1, "Description is required")
    .max(200, "Description too long"),
  image: z
    .string()
    .min(1, "Image is required")
    .refine((val) => val.startsWith("data:image/") || val.startsWith("http"), {
      message: "Image must be a valid base64 or URL",
    }),
});

export type CategoryFormData = z.infer<typeof categorySchema>;
