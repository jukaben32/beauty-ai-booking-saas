"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Activity,
  Bot,
  CalendarDays,
  CheckCircle2,
  Clock,
  CreditCard,
  LayoutDashboard,
  MessageCircle,
  Plus,
  Search,
  Settings,
  Sparkles,
  Stethoscope,
  UserRound,
  UsersRound,
} from "lucide-react";
import { appointments as seedAppointments, businessVerticals, clinicSettings, patients, services } from "@/lib/demo-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Appointment, AppointmentStatus } from "@/types";

type View =
  | "landing"
  | "login"
  | "signup"
  | "onboarding"
  | "dashboard"
  | "calendar"
  | "appointments"
  | "patients"
  | "services"
  | "ai-settings"
  | "settings"
  | "billing"
  | "profile"
  | "pricing"
  | "widget";

const nav = [
  ["dashboard", "Dashboard", LayoutDashboard],
  ["calendar", "Calendar", CalendarDays],
  ["appointments", "Appointments", Clock],
  ["patients", "Patients", UsersRound],
  ["services", "Services", Stethoscope],
  ["ai-settings", "AI settings", Bot],
  ["settings", "Settings", Settings],
  ["billing", "Billing", CreditCard],
  ["profile", "Profile", UserRound],
] as const;

const statusTone: Record<AppointmentStatus, string> = {
  booked: "bg-amber-100 text-amber-700",
  confirmed: "bg-teal-100 text-teal-700",
  completed: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-rose-100 text-rose-700",
  "no-show": "bg-slate-200 text-slate-700",
};

export function ClinicApp({ view }: { view: View }) {
  const [query, setQuery] = useState("");
  const [appointments, setAppointments] = useState<Appointment[]>(seedAppointments);
  const [chatOpen, setChatOpen] = useState(view === "widget");
  const [selectedService, setSelectedService] = useState(services[0].name);
  const [selectedDate, setSelectedDate] = useState("2026-05-04");

  const stats = useMemo(() => {
    const today = appointments.filter((item) => item.date === "2026-04-29").length;
    const upcoming = appointments.filter((item) => ["booked", "confirmed"].includes(item.status)).length;
    const completed = appointments.filter((item) => item.status === "completed").length;
    const cancelled = appointments.filter((item) => item.status === "cancelled").length;
    return { today, upcoming, completed, cancelled };
  }, [appointments]);

  const addDemoAppointment = () => {
    const newAppointment: Appointment = {
      id: `APT-${1027 + appointments.length}`,
      patientName: "New Widget Client",
      patientEmail: "patient@example.com",
      patientPhone: "+1 809 555 0199",
      service: selectedService,
      date: selectedDate,
      time: "10:00",
      duration: services.find((service) => service.name === selectedService)?.duration ?? 30,
      status: "booked",
      source: "widget",
    };
    setAppointments((current) => [newAppointment, ...current]);
  };

  const updateStatus = (id: string, status: AppointmentStatus) => {
    setAppointments((current) => current.map((item) => (item.id === id ? { ...item, status } : item)));
  };

  if (view === "landing") return <Landing />;
  if (view === "login" || view === "signup") return <Auth mode={view} />;
  if (view === "onboarding") return <Onboarding />;
  if (view === "pricing") return <Pricing />;
  if (view === "widget") {
    return (
      <main className="min-h-screen gradient-mesh p-6">
        <WidgetPanel
          addDemoAppointment={addDemoAppointment}
          selectedDate={selectedDate}
          selectedService={selectedService}
          setSelectedDate={setSelectedDate}
          setSelectedService={setSelectedService}
        />
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="glass-sidebar hidden min-h-screen p-5 lg:block">
        <Link href="/" className="mb-8 flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-lg gradient-brand text-white">
            <Stethoscope className="size-5" />
          </span>
          <span>
            <strong className="block text-slate-950">Booking IA</strong>
            <span className="text-xs text-slate-500">Multi-service SaaS</span>
          </span>
        </Link>
        <nav className="space-y-1">
          {nav.map(([key, label, Icon]) => (
            <Link
              key={key}
              href={`/app/${key === "dashboard" ? "dashboard" : key}`}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                view === key ? "nav-active text-teal-800" : "text-slate-600 hover:bg-white hover:text-slate-950"
              }`}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="min-w-0">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b bg-white/85 px-4 py-3 backdrop-blur lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">{clinicSettings.businessName}</p>
            <h1 className="text-xl font-bold text-slate-950">{titleFor(view)}</h1>
          </div>
          <div className="hidden w-80 items-center gap-2 rounded-lg border bg-white px-3 py-2 md:flex">
            <Search className="size-4 text-slate-400" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full outline-none" placeholder="Search clients, bookings..." />
          </div>
        </header>
        <section className="p-4 lg:p-8">
          {view === "dashboard" && <Dashboard stats={stats} appointments={appointments} />}
          {view === "calendar" && <CalendarView appointments={appointments} updateStatus={updateStatus} />}
          {view === "appointments" && <AppointmentsView appointments={appointments} updateStatus={updateStatus} />}
          {view === "patients" && <PatientsView query={query} />}
          {view === "services" && <ServicesView />}
          {view === "ai-settings" && <AiSettings />}
          {view === "settings" && <ScheduleSettings />}
          {view === "billing" && <Billing />}
          {view === "profile" && <Profile />}
        </section>
      </main>
      <button
        onClick={() => setChatOpen((open) => !open)}
        className="fixed bottom-5 right-5 z-20 grid size-14 place-items-center rounded-full gradient-brand text-white shadow-lg"
        aria-label="Open appointment widget"
      >
        <MessageCircle className="size-6" />
      </button>
      {chatOpen && (
        <div className="fixed bottom-24 right-5 z-20 w-[min(380px,calc(100vw-2rem))]">
          <WidgetPanel
            addDemoAppointment={addDemoAppointment}
            selectedDate={selectedDate}
            selectedService={selectedService}
            setSelectedDate={setSelectedDate}
            setSelectedService={setSelectedService}
          />
        </div>
      )}
    </div>
  );
}

function Landing() {
  return (
    <main className="gradient-mesh min-h-screen">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-3 font-bold text-slate-950">
          <span className="grid size-10 place-items-center rounded-lg gradient-brand text-white"><Sparkles className="size-5" /></span>
          Booking IA Agents
        </Link>
        <div className="flex gap-3">
          <Link className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-white" href="/login">Sign in</Link>
          <Link className="rounded-lg gradient-brand px-4 py-2 text-sm font-semibold text-white" href="/signup">Start free</Link>
        </div>
      </nav>
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-14 lg:grid-cols-[1fr_460px] lg:items-center">
        <div>
          <p className="mb-4 inline-flex rounded-full bg-teal-100 px-3 py-1 text-sm font-semibold text-teal-800">AI appointment booking for service businesses</p>
          <h1 className="max-w-3xl text-4xl font-black leading-tight text-slate-950 md:text-6xl">Let AI handle bookings while your team runs the day.</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-600">A SaaS dashboard for appointments, clients, services, availability, billing, and an embeddable AI widget for clinics, dental offices, spas, salons, and barber shops.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link className="rounded-lg gradient-brand px-5 py-3 font-semibold text-white" href="/signup">Create business</Link>
            <Link className="rounded-lg border bg-white px-5 py-3 font-semibold text-slate-800" href={`/widget/${clinicSettings.slug}`}>Preview widget</Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {businessVerticals.map((vertical) => (
              <div key={vertical.id} className="rounded-lg border bg-white/80 p-3">
                <strong className="text-sm text-slate-900">{vertical.name}</strong>
                <p className="mt-1 text-xs text-slate-500">{vertical.services.slice(0, 2).join(", ")}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-card rounded-xl p-5">
          <Dashboard stats={{ today: 2, upcoming: 3, completed: 1, cancelled: 0 }} appointments={seedAppointments.slice(0, 2)} compact />
        </div>
      </section>
    </main>
  );
}

function Auth({ mode }: { mode: "login" | "signup" }) {
  return (
    <main className="grid min-h-screen place-items-center gradient-mesh p-6">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-sm">
        <Stethoscope className="mb-4 size-9 text-teal-700" />
        <h1 className="text-2xl font-bold text-slate-950">{mode === "login" ? "Welcome back" : "Create your booking account"}</h1>
        <p className="mt-2 text-sm text-slate-500">This starter uses a local demo flow. Connect Supabase to enable real authentication.</p>
        <div className="mt-6 space-y-3">
          {mode === "signup" && <input className="w-full rounded-lg border px-3 py-2" placeholder="Full name" />}
          <input className="w-full rounded-lg border px-3 py-2" placeholder="Email" />
          <input className="w-full rounded-lg border px-3 py-2" placeholder="Password" type="password" />
          <Link href={mode === "signup" ? "/onboarding" : "/app/dashboard"} className="block rounded-lg gradient-brand px-4 py-2.5 text-center font-semibold text-white">
            {mode === "signup" ? "Create account" : "Sign in"}
          </Link>
        </div>
      </div>
    </main>
  );
}

function Onboarding() {
  return (
    <main className="grid min-h-screen place-items-center gradient-mesh p-6">
      <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold">Launch your booking business</h1>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          <input className="rounded-lg border px-3 py-2" placeholder="Business name" defaultValue={clinicSettings.businessName} />
          <input className="rounded-lg border px-3 py-2" placeholder="Unique widget slug" defaultValue={clinicSettings.slug} />
          <select className="rounded-lg border px-3 py-2" defaultValue={clinicSettings.timezone}>
            <option>America/Santo_Domingo</option>
            <option>America/New_York</option>
            <option>Europe/Madrid</option>
          </select>
          <select className="rounded-lg border px-3 py-2" defaultValue={clinicSettings.businessKind}>
            {businessVerticals.map((vertical) => <option key={vertical.id} value={vertical.id}>{vertical.name}</option>)}
          </select>
          <input className="rounded-lg border px-3 py-2" placeholder="Provider or team name" defaultValue={clinicSettings.providerName} />
        </div>
        <Link href="/app/dashboard" className="mt-6 inline-flex rounded-lg gradient-brand px-5 py-3 font-semibold text-white">Launch business</Link>
      </div>
    </main>
  );
}

function Dashboard({ stats, appointments, compact = false }: { stats: { today: number; upcoming: number; completed: number; cancelled: number }; appointments: Appointment[]; compact?: boolean }) {
  return (
    <div className="space-y-6">
      {!compact && <p className="text-slate-600">Manage appointment flow, client records, services, and AI-assisted bookings from one place.</p>}
      <div className="grid gap-4 md:grid-cols-4">
        <Stat label="Today" value={stats.today} icon={CalendarDays} />
        <Stat label="Upcoming" value={stats.upcoming} icon={Clock} />
        <Stat label="Completed" value={stats.completed} icon={CheckCircle2} />
        <Stat label="Cancelled" value={stats.cancelled} icon={Activity} />
      </div>
      <AppointmentList appointments={appointments} />
    </div>
  );
}

function Stat({ label, value, icon: Icon }: { label: string; value: number; icon: typeof Activity }) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm text-slate-500">{label}</span>
        <Icon className="size-4 text-teal-700" />
      </div>
      <strong className="stat-number text-3xl text-slate-950">{value}</strong>
    </div>
  );
}

function AppointmentList({ appointments }: { appointments: Appointment[] }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="border-b px-5 py-4 font-semibold">Recent appointments</div>
      <div className="divide-y">
        {appointments.map((item) => (
          <div key={item.id} className="grid gap-3 px-5 py-4 md:grid-cols-[1.2fr_1fr_auto] md:items-center">
            <div>
              <strong className="block text-slate-950">{item.patientName}</strong>
              <span className="text-sm text-slate-500">{item.service}</span>
            </div>
            <span className="text-sm text-slate-600">{formatDate(item.date)} at {item.time}</span>
            <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${statusTone[item.status]}`}>{item.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AppointmentsView({ appointments, updateStatus }: { appointments: Appointment[]; updateStatus: (id: string, status: AppointmentStatus) => void }) {
  return (
    <div className="space-y-4">
      <AppointmentList appointments={appointments} />
      <div className="grid gap-3 md:grid-cols-3">
        {appointments.map((item) => (
          <div key={item.id} className="rounded-xl bg-white p-4 shadow-sm">
            <strong>{item.id}</strong>
            <p className="text-sm text-slate-500">{item.patientEmail}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {(["confirmed", "completed", "cancelled", "no-show"] as AppointmentStatus[]).map((status) => (
                <button key={status} onClick={() => updateStatus(item.id, status)} className="rounded-lg border px-3 py-1.5 text-xs font-semibold hover:bg-slate-50">{status}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CalendarView({ appointments, updateStatus }: { appointments: Appointment[]; updateStatus: (id: string, status: AppointmentStatus) => void }) {
  const days = ["2026-04-29", "2026-04-30", "2026-05-01", "2026-05-02", "2026-05-03", "2026-05-04", "2026-05-05"];
  return (
    <div className="grid gap-4 md:grid-cols-7">
      {days.map((day) => (
        <div key={day} className="min-h-48 rounded-xl bg-white p-3 shadow-sm">
          <strong className="text-sm">{formatDate(day)}</strong>
          <div className="mt-3 space-y-2">
            {appointments.filter((item) => item.date === day).map((item) => (
              <button key={item.id} onClick={() => updateStatus(item.id, "confirmed")} className="w-full rounded-lg bg-teal-50 p-2 text-left text-xs text-teal-900">
                {item.time} {item.patientName}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function PatientsView({ query }: { query: string }) {
  const filtered = patients.filter((patient) => patient.name.toLowerCase().includes(query.toLowerCase()) || patient.email.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {filtered.map((patient) => (
        <div key={patient.id} className="rounded-xl bg-white p-5 shadow-sm">
          <UserRound className="mb-3 size-8 text-teal-700" />
          <strong className="block">{patient.name}</strong>
          <span className="text-sm text-slate-500">{patient.email}</span>
          <p className="mt-3 text-sm text-slate-600">{patient.notes}</p>
        </div>
      ))}
    </div>
  );
}

function ServicesView() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {services.map((service) => (
        <div key={service.id} className="rounded-xl bg-white p-5 shadow-sm">
          <Stethoscope className="mb-3 size-8 text-teal-700" />
          <strong>{service.name}</strong>
          <span className="mt-2 inline-flex rounded-full bg-teal-50 px-2 py-1 text-xs font-semibold text-teal-700">{service.category}</span>
          <p className="mt-2 text-sm text-slate-500">{service.description}</p>
          <div className="mt-4 flex justify-between text-sm font-semibold">
            <span>{service.duration} min</span>
            <span>{service.price ? formatCurrency(service.price) : "Optional"}</span>
          </div>
        </div>
      ))}
      <button className="flex min-h-48 items-center justify-center gap-2 rounded-xl border border-dashed bg-white p-5 font-semibold text-teal-700"><Plus className="size-4" /> Add service</button>
    </div>
  );
}

function AiSettings() {
  const embed = `<iframe src="http://localhost:3000/widget/${clinicSettings.slug}" width="420" height="680"></iframe>`;
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <div className="rounded-xl bg-white p-5 shadow-sm">
        <h2 className="font-bold">Agent behavior</h2>
        <div className="mt-4 grid gap-3">
          <input className="rounded-lg border px-3 py-2" defaultValue={clinicSettings.themeColor} />
          <select className="rounded-lg border px-3 py-2" defaultValue={clinicSettings.tone}><option>Professional and friendly</option><option>Warm and concise</option></select>
          <textarea className="min-h-32 rounded-lg border px-3 py-2" defaultValue={clinicSettings.questions.join("\n")} />
        </div>
      </div>
      <div className="rounded-xl bg-white p-5 shadow-sm">
        <h2 className="font-bold">Embed widget</h2>
        <pre className="mt-4 overflow-auto rounded-lg bg-slate-950 p-3 text-xs text-slate-100">{embed}</pre>
        <Link className="mt-4 inline-flex rounded-lg gradient-brand px-4 py-2 font-semibold text-white" href={`/widget/${clinicSettings.slug}`}>Preview widget</Link>
      </div>
    </div>
  );
}

function ScheduleSettings() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <h2 className="font-bold">Availability</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-5">
        {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
          <label key={day} className="flex items-center justify-between rounded-lg border p-3 text-sm">
            {day}
            <input type="checkbox" defaultChecked={clinicSettings.availableDays.includes(day)} />
          </label>
        ))}
      </div>
    </div>
  );
}

function Billing() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {["Free trial", "Professional", "Enterprise"].map((plan, index) => (
        <div key={plan} className="rounded-xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold">{plan}</h2>
          <strong className="mt-4 block text-3xl">{index === 0 ? "$0" : index === 1 ? "$49" : "$149"}</strong>
          <p className="mt-2 text-sm text-slate-500">Appointments, client records, AI widget, and business controls.</p>
        </div>
      ))}
    </div>
  );
}

function Profile() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <h2 className="font-bold">Business profile</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <input className="rounded-lg border px-3 py-2" defaultValue={clinicSettings.providerName} />
        <input className="rounded-lg border px-3 py-2" defaultValue={clinicSettings.businessName} />
        <input className="rounded-lg border px-3 py-2" defaultValue={clinicSettings.timezone} />
        <input className="rounded-lg border px-3 py-2" defaultValue={clinicSettings.slug} />
      </div>
    </div>
  );
}

function Pricing() {
  return (
    <main className="min-h-screen gradient-mesh p-6">
      <div className="mx-auto max-w-5xl pt-12">
        <h1 className="text-4xl font-black">Pricing</h1>
        <div className="mt-8"><Billing /></div>
      </div>
    </main>
  );
}

function WidgetPanel({ addDemoAppointment, selectedDate, selectedService, setSelectedDate, setSelectedService }: {
  addDemoAppointment: () => void;
  selectedDate: string;
  selectedService: string;
  setSelectedDate: (value: string) => void;
  setSelectedService: (value: string) => void;
}) {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("Hi, I can help book a visit or answer questions about services, hours, and availability.");
  const [isAsking, setIsAsking] = useState(false);

  const askAgent = async () => {
    if (!message.trim()) return;
    setIsAsking(true);
    try {
      const response = await fetch("/api/widget/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await response.json();
      setReply(data.reply || "I can help you choose a service, date, and time.");
    } catch {
      setReply("I can help you choose a service, date, and time. Please try again.");
    } finally {
      setIsAsking(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-2xl">
      <div className="gradient-brand p-4 text-white">
        <strong className="flex items-center gap-2"><Bot className="size-5" /> Booking IA assistant</strong>
        <p className="mt-1 text-sm text-white/80">Book an appointment or ask a service question.</p>
      </div>
      <div className="space-y-3 p-4">
        <div className="rounded-lg bg-slate-100 p-3 text-sm">{reply}</div>
        <div className="flex gap-2">
          <input
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="min-w-0 flex-1 rounded-lg border px-3 py-2 text-sm"
            placeholder="Ask to book, reschedule, or compare services..."
          />
          <button onClick={askAgent} className="rounded-lg border px-3 py-2 text-sm font-semibold text-teal-700" disabled={isAsking}>
            {isAsking ? "..." : "Ask"}
          </button>
        </div>
        <select value={selectedService} onChange={(event) => setSelectedService(event.target.value)} className="w-full rounded-lg border px-3 py-2">
          {services.map((service) => <option key={service.id}>{service.name}</option>)}
        </select>
        <input value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} className="w-full rounded-lg border px-3 py-2" type="date" />
        <div className="grid grid-cols-3 gap-2">
          {["09:00", "10:00", "11:30"].map((slot) => <button key={slot} className="rounded-lg border px-3 py-2 text-sm hover:bg-teal-50">{slot}</button>)}
        </div>
        <button onClick={addDemoAppointment} className="w-full rounded-lg gradient-brand px-4 py-2.5 font-semibold text-white">Confirm booking</button>
      </div>
    </div>
  );
}

function titleFor(view: View) {
  return view.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join(" ");
}
