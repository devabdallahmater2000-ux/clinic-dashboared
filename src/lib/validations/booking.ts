import { z } from "zod";

// Schema للحجز
export const booking_schema = z.object({
  patientId: z.number().min(1, "Patient is required"),
  doctorName: z.string().min(1, "Doctor name is required").max(100, "Doctor name too long"),
  date: z.string().min(1, "Date is required").regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)"),
  time: z.string().min(1, "Time is required").regex(/^\d{2}:\d{2}$/, "Invalid time format (HH:MM)"),
  status: z.enum(["pending", "confirmed", "cancelled"], { message: "Status is required" }),
  notes: z.string().max(500, "Notes too long").optional(),
});

export type BookingFormData = z.infer<typeof booking_schema>;

// Schema للمريض الجديد
export const patient_schema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long"),
  email: z.string().email("Invalid email").min(1, "Email is required"),
  phone: z.string().min(10, "Phone must be at least 10 digits").max(15, "Phone too long"),
  dateOfBirth: z.string().min(1, "Date of Birth is required").regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)"),
});

export type PatientFormData = z.infer<typeof patient_schema>;