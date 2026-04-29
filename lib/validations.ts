import { z } from "zod";

export const appointmentSchema = z.object({
  patientName: z.string().min(2),
  patientEmail: z.string().email(),
  patientPhone: z.string().min(7),
  service: z.string().min(2),
  date: z.string().min(8),
  time: z.string().min(4),
});
