import { businessVerticals, clinicSettings, services } from "@/lib/demo-data";

type AgentRequest = {
  message: string;
};

function localReply(message: string) {
  const lower = message.toLowerCase();
  if (lower.includes("book") || lower.includes("appointment") || lower.includes("cita") || lower.includes("agenda")) {
    return "I can help with that. Choose a service, date, and time, then share the client name, phone, and email to confirm the booking.";
  }

  if (lower.includes("spa") || lower.includes("salon") || lower.includes("barber") || lower.includes("dental") || lower.includes("medical")) {
    return "This assistant can be configured for dental clinics, medical offices, spas, salons, nail studios, and barber shops. The owner controls services, availability, tone, and booking rules from the dashboard.";
  }

  return `I can answer questions about ${clinicSettings.businessName}, explain available services, and guide clients through appointment booking.`;
}

export async function askBookingAgent({ message }: AgentRequest) {
  if (!process.env.OPENAI_API_KEY) {
    return localReply(message);
  }

  const serviceSummary = services.map((service) => `${service.name} (${service.category}, ${service.duration} min)`).join("; ");
  const verticalSummary = businessVerticals.map((vertical) => `${vertical.name}: ${vertical.services.join(", ")}`).join("; ");

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-5.4-mini",
      input: [
        {
          role: "system",
          content:
            "You are a friendly booking assistant for a SaaS appointment widget. Help users book appointments, answer business questions, and adapt language to clinics, dental offices, spas, salons, nail studios, and barber shops. Never ask for sensitive medical details. Keep replies concise and practical.",
        },
        {
          role: "user",
          content: `Business: ${clinicSettings.businessName}. Provider/team: ${clinicSettings.providerName}. Tone: ${clinicSettings.tone}. Services: ${serviceSummary}. Supported verticals: ${verticalSummary}. User message: ${message}`,
        },
      ],
    }),
  });

  if (!response.ok) {
    return localReply(message);
  }

  const data = await response.json();
  return data.output_text || data.output?.[0]?.content?.[0]?.text || localReply(message);
}
