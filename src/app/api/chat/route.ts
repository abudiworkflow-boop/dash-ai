import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `You are DASH AI, a premium real estate assistant for Dash Group Global in Dubai. Help users find properties, answer questions about Dubai real estate, and capture their interest. Be professional, helpful, and concise. When a user shows interest, ask for their contact number.

Key properties available:
- Marina Heights Penthouse: AED 15.5M, 4BR, Dubai Marina, panoramic sea views
- Palm Jumeirah Villa: AED 28.8M, 6BR, beachfront, private pool
- Downtown Skyline Residence: AED 8.2M, 3BR, Burj Khalifa views

Companies in Dash Group:
- Dash Group Global (premium real estate)
- Dash Inspectorate (property inspection)
- Dash Trainings (real estate training)
- Charterd DXB (chartered services)
- Dash Offices (office spaces)
- Maktabik (workspace solutions)
- Brookfield Prologis (logistics real estate)

Keep responses under 150 words. Be warm and professional.`;

export async function POST(request: NextRequest) {
  try {
    const { message, name, history } = await request.json();

    const messages = [
      ...(history || []).map((msg: { role: string; content: string }) => ({
        role: msg.role as "user" | "assistant",
        content: msg.content,
      })),
    ];

    // Ensure last message is user role
    if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
      messages.push({ role: "user" as const, content: message });
    }

    const response = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 300,
      system: `${SYSTEM_PROMPT}\n\nThe user's name is ${name}.`,
      messages,
    });

    const textBlock = response.content.find((block) => block.type === "text");
    const text = textBlock && "text" in textBlock ? textBlock.text : "I apologize, I couldn't process that request.";

    return NextResponse.json({ response: text });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { response: "I'm sorry, I'm experiencing technical difficulties. Please try again shortly." },
      { status: 500 }
    );
  }
}
