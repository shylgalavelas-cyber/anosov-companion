import { NextResponse } from "next/server";
import { getCharacter, type CharacterId } from "@/lib/characters";
import { getOpenAIClient, getOpenAIModel } from "@/lib/openai";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const characterId = body.characterId as CharacterId;
    const messages = body.messages as {
      role: "user" | "assistant";
      content: string;
    }[];

    const character = getCharacter(characterId);
    if (!character) {
      return NextResponse.json({ error: "Unknown character" }, { status: 400 });
    }

    const openai = getOpenAIClient();
    if (!openai) {
      return NextResponse.json(
        {
          error:
            "OPENAI_API_KEY is not configured. Add it to web/.env.local or the root .env file.",
        },
        { status: 503 }
      );
    }

    const response = await openai.chat.completions.create({
      model: getOpenAIModel(),
      messages: [
        { role: "system", content: character.systemPrompt },
        ...messages.map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
      ],
    });

    const reply = response.choices[0]?.message?.content?.trim();
    if (!reply) {
      return NextResponse.json({ error: "Empty response" }, { status: 502 });
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
