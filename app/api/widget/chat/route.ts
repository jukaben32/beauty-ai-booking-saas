import { NextResponse } from "next/server";
import { askBookingAgent } from "@/lib/ai/openai";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const reply = await askBookingAgent({ message: String(body.message ?? "") });

  return NextResponse.json({
    ok: true,
    reply,
    provider: process.env.OPENAI_API_KEY ? "openai" : "local-demo",
  });
}
