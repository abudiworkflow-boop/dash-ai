import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { getLeads, addLead } from "@/lib/leads";

export async function GET() {
  const leads = getLeads();
  return NextResponse.json(leads);
}

export async function POST(request: NextRequest) {
  try {
    const { name, firstMessage } = await request.json();

    const lead = {
      id: uuidv4(),
      name,
      firstMessage: firstMessage || "",
      company: "Dash Group Global",
      source: "Website Chat",
      status: "New",
      timestamp: new Date().toISOString(),
      value: "TBD",
    };

    addLead(lead);

    return NextResponse.json({ success: true, lead });
  } catch (error) {
    console.error("Leads API error:", error);
    return NextResponse.json(
      { error: "Failed to save lead" },
      { status: 500 }
    );
  }
}
