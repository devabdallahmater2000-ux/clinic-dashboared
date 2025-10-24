import { z } from "zod";

export const nurseSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long"),
  email: z.string().email("Invalid email").min(1, "Email is required"),
  phone: z.string().min(10, "Phone must be at least 10 digits").max(15, "Phone too long"),
  role: z.enum(["RN", "LPN"], { message: "Role is required" }),
  status: z.enum(["active", "inactive"], { message: "Status is required" }),
  image: z.string()
    .min(1, "Image is required")
    .refine((val) => val.startsWith('data:image/') || val.startsWith('http'), {
      message: "Image must be a valid base64 or URL",
    }),
});

export type NurseFormData = z.infer<typeof nurseSchema>;