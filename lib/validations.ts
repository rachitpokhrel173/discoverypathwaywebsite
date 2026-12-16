import { z } from "zod";
import { destinations } from "@/data/destinations";

export const contactFormSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name").max(100),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(7, "Please enter a valid phone number")
    .max(20, "Please enter a valid phone number")
    .regex(/^[0-9+\-\s()]+$/, "Phone number can only contain digits and + - ( )"),
  destination: z.enum(
    ["not-sure", ...destinations.map((d) => d.slug)] as unknown as [string, ...string[]],
    { errorMap: () => ({ message: "Please select a preferred destination" }) }
  ),
  intake: z.enum(["next-3-months", "3-6-months", "6-12-months", "exploring"], {
    errorMap: () => ({ message: "Please select your study intake timeframe" }),
  }),
  message: z.string().max(1000).optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

/* ---------- Booking ---------- */

export const sessionTypes = [
  { value: "counselling", label: "Free counselling session", short: "Counselling", minutes: 45 },
  { value: "ielts-trial", label: "IELTS trial class", short: "IELTS trial", minutes: 60 },
  { value: "pte-trial", label: "PTE trial class", short: "PTE trial", minutes: 60 },
  { value: "japanese-trial", label: "Japanese trial class", short: "Japanese trial", minutes: 60 },
  { value: "korean-trial", label: "Korean trial class", short: "Korean trial", minutes: 60 },
] as const;

export const meetingModes = [
  { value: "office", label: "At our Banepa office" },
  { value: "phone", label: "Phone / WhatsApp call" },
  { value: "video", label: "Video call" },
] as const;

/** Bookable start times (office hours Sun–Fri 06:00–18:00, Nepal time). */
export const timeSlots = ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

export const bookingSchema = z.object({
  sessionType: z.enum(sessionTypes.map((s) => s.value) as unknown as [string, ...string[]], {
    errorMap: () => ({ message: "Please choose what you'd like to book" }),
  }),
  mode: z.enum(meetingModes.map((m) => m.value) as unknown as [string, ...string[]], {
    errorMap: () => ({ message: "Please choose how you'd like to meet" }),
  }),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a date"),
  time: z.string().refine((t) => timeSlots.includes(t), "Please choose a time"),
  fullName: z.string().min(2, "Please enter your full name").max(100),
  phone: z
    .string()
    .min(7, "Please enter a valid phone number")
    .max(20, "Please enter a valid phone number")
    .regex(/^[0-9+\-\s()]+$/, "Phone number can only contain digits and + - ( )"),
  email: z.union([z.literal(""), z.string().email("Please enter a valid email address")]).optional(),
  destination: z.string().max(40).optional(),
  note: z.string().max(1000).optional(),
});

export type BookingValues = z.infer<typeof bookingSchema>;

/* ---------- Eligibility result hand-off ---------- */

export const eligibilityLeadSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name").max(100),
  phone: z
    .string()
    .min(7, "Please enter a valid phone number")
    .max(20, "Please enter a valid phone number")
    .regex(/^[0-9+\-\s()]+$/, "Phone number can only contain digits and + - ( )"),
  summary: z.string().min(1).max(3000),
});
