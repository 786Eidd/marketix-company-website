import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name too long."),

  email: z
    .string()
    .email("Please enter a valid email address."),

  phone: z
    .string()
    .optional()
    .refine(
      (val) => !val || /^[+\d\s\-().]{7,20}$/.test(val),
      "Invalid phone number format."
    ),

  subject: z
    .string()
    .min(3, "Subject must be at least 3 characters.")
    .max(120, "Subject too long."),

  message: z
    .string()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message must be under 2000 characters."),

  service: z
    .string()
    .optional(), // from selectedService pill on the frontend
});

export type ContactFormData = z.infer<typeof contactSchema>;