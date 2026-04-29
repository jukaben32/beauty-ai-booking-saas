import type { Appointment, ClinicService, ClinicSettings, Patient } from "@/types";

export const clinicSettings: ClinicSettings = {
  businessName: "Beauty IA Studio",
  providerName: "Micheline Studio Team",
  businessKind: "salon",
  labels: {
    business: "Business",
    provider: "Specialist",
    client: "Client",
    services: "Services",
  },
  slug: "beauty-ia-studio",
  timezone: "America/Santo_Domingo",
  themeColor: "#0d9488",
  tone: "Professional and friendly",
  slotDuration: 30,
  questions: [
    "What services are available?",
    "What are the business hours?",
    "How can I reschedule a booking?",
    "Can I book as a dental clinic, medical office, spa, salon, or barbershop?",
  ],
  availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  blockedDates: ["2026-04-30"],
};

export const businessVerticals = [
  {
    id: "dental",
    name: "Dental clinic",
    services: ["Dental cleaning", "Whitening consultation", "Orthodontic evaluation"],
  },
  {
    id: "medical",
    name: "Medical office",
    services: ["General consultation", "Follow-up visit", "Telehealth check-in"],
  },
  {
    id: "spa",
    name: "Spa",
    services: ["Relaxing massage", "Facial treatment", "Body scrub"],
  },
  {
    id: "salon",
    name: "Beauty salon",
    services: ["Hair styling", "Color consultation", "Manicure and pedicure"],
  },
  {
    id: "barbershop",
    name: "Barber shop",
    services: ["Classic haircut", "Beard trim", "Haircut and beard package"],
  },
];

export const services: ClinicService[] = [
  {
    id: "srv-hair",
    name: "Hair styling",
    category: "Beauty salon",
    duration: 30,
    price: 50,
    description: "Wash, styling, and finish for everyday or event looks.",
  },
  {
    id: "srv-beard",
    name: "Beard trim",
    category: "Barber shop",
    duration: 25,
    price: 35,
    description: "Shape, trim, and detail work for a clean profile.",
  },
  {
    id: "srv-dental",
    name: "Dental cleaning",
    category: "Dental clinic",
    duration: 45,
    price: 75,
    description: "Routine preventive cleaning and oral health review.",
  },
  {
    id: "srv-facial",
    name: "Facial treatment",
    category: "Spa",
    duration: 50,
    price: 90,
    description: "Skin consultation, cleansing, exfoliation, and hydration.",
  },
  {
    id: "srv-medical",
    name: "General consultation",
    category: "Medical office",
    duration: 30,
    price: 60,
    description: "First visit, concern review, and next-step guidance.",
  },
];

export const patients: Patient[] = [
  { id: "pat-001", name: "Maria Gomez", email: "maria@example.com", phone: "+1 809 555 0101", notes: "Prefers morning appointments.", visits: 3 },
  { id: "pat-002", name: "Amit Shah", email: "amit@example.com", phone: "+1 809 555 0102", notes: "Wants beard trim and haircut package.", visits: 2 },
  { id: "pat-003", name: "John Smith", email: "john@example.com", phone: "+1 809 555 0103", notes: "New client.", visits: 1 },
];

export const appointments: Appointment[] = [
  {
    id: "APT-1024",
    patientName: "Maria Gomez",
    patientEmail: "maria@example.com",
    patientPhone: "+1 809 555 0101",
    service: "Hair styling",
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
    service: "Beard trim",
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
    service: "Dental cleaning",
    date: "2026-05-01",
    time: "15:00",
    duration: 20,
    status: "completed",
    source: "dashboard",
  },
];
