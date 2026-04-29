import { NextResponse } from "next/server"; import { getAvailableSlots } from "@/lib/slots"; export async function GET() { return NextResponse.json({ ok: true, slots: getAvailableSlots() }); }
