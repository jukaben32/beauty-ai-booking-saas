import type { Appointment, ClinicService, ClinicSettings, Patient } from "@/types";

export const clinicSettings: ClinicSettings = {
  clinicName: "Doctor IA Clinic",
  doctorName: "Dr. John Carter",
  slug: "doctor-ia-clinic",
  timezone: "America/Santo_Domingo",
  themeColor: "#0d9488",
  tone: "Professional and friendly",
  slotDuration: 30,
  questions: [
    "What services do you offer?",
    "What are your office hours?",
    "How can I reschedule an appointment?",
  ],
  availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  blockedDates: ["2026-04-30"],
};

export const services: ClinicService[] = [
  {
    id: "srv-general",
    name: "General consultation",
    duration: 30,
    price: 50,
    description: "First visit, symptoms review, and next-step guidance.",
  },
  {
    id: "srv-followup",
    name: "Follow-up visit",
    duration: 30,
    price: 35,
    description: "Progress review for an existing treatment plan.",
  },
  {
    id: "srv-telehealth",
    name: "Telehealth check-in",
    duration: 20,
    price: 25,
    description: "Remote appointment for quick questions and minor concerns.",
  },
];

export const patients: Patient[] = [
  { id: "pat-001", name: "Maria Gomez", email: "maria@example.com", phone: "+1 809 555 0101", notes: "Prefers morning appointments.", visits: 3 },
  { id: "pat-002", name: "Amit Shah", email: "amit@example.com", phone: "+1 809 555 0102", notes: "Follow-up after lab results.", visits: 2 },
  { id: "pat-003", name: "John Smith", email: "john@example.com", phone: "+1 809 555 0103", notes: "New patient.", visits: 1 },
];

export const appointments: Appointment[] = [
  {
    id: "APT-1024",
    patientName: "Maria Gomez",
    patientEmail: "maria@example.com",
    patientPhone: "+1 809 555 0101",
    service: "General consultation",
    date: "2026-04-29",
    time: "09:00",
    duration: 30,
    status: "confirmed",
    source: "widget",
  },
  {
    id: "APT-1025",
    patientName: "Amit Shah",
    patientEmail: "amit@example.com",
    patientPhone: "+1 809 555 0102",
    service: "Follow-up visit",
    date: "2026-04-29",
    time: "11:30",
    duration: 30,
    status: "booked",
    source: "ai",
  },
  {
    id: "APT-1026",
    patientName: "John Smith",
    patientEmail: "john@example.com",
    patientPhone: "+1 809 555 0103",
    service: "Telehealth check-in",
    date: "2026-05-01",
    time: "15:00",
    duration: 20,
    status: "completed",
    source: "dashboard",
  },
];
