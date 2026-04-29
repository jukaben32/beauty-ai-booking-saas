export type AppointmentStatus = "booked" | "confirmed" | "completed" | "cancelled" | "no-show";

export type Appointment = {
  id: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  service: string;
  date: string;
  time: string;
  duration: number;
  status: AppointmentStatus;
  source: "widget" | "dashboard" | "ai";
};

export type Patient = {
  id: string;
  name: string;
  email: string;
  phone: string;
  notes?: string;
  visits: number;
};

export type ClinicService = {
  id: string;
  name: string;
  category: string;
  duration: number;
  price?: number;
  description: string;
};

export type BusinessKind = "medical" | "dental" | "spa" | "salon" | "barbershop";

export type ClinicSettings = {
  businessName: string;
  providerName: string;
  businessKind: BusinessKind;
  labels: {
    business: string;
    provider: string;
    client: string;
    services: string;
  };
  slug: string;
  timezone: string;
  themeColor: string;
  tone: string;
  slotDuration: number;
  questions: string[];
  availableDays: string[];
  blockedDates: string[];
};
