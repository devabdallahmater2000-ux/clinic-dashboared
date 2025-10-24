import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long"),
  email: z.string().email("Invalid email").min(1, "Email is required"),
  phone: z.string().min(10, "Phone too long").max(15, "Phone too long"),
  dateOfBirth: z.string().min(1, "Date of Birth is required"),
  image: z.string().optional(),
});

export const passwordSchema = z.object({
  current: z.string().min(1, "Current password required"),
  new: z.string().min(8, "New password must be at least 8 characters").max(50, "Too long"),
  confirm: z.string().min(1, "Confirmation required"),
}).refine((data) => data.new === data.confirm, {
  message: "Passwords don't match",
  path: ["confirm"],
});

export const clinicSchema = z.object({
  clinicName: z.string().min(1, "Clinic name required"),
  address: z.string().min(1, "Address required"),
  hours: z.string().min(1, "Hours required"),
  logo: z.string().min(1, "Logo required").refine((val) => val.startsWith('data:image/') || val.startsWith('http'), "Valid logo required"),
});

export type ProfileFormData = z.infer<typeof profileSchema>;
export type PasswordFormData = z.infer<typeof passwordSchema>;
export type ClinicFormData = z.infer<typeof clinicSchema>;