import { NextResponse } from "next/server";
import { gemini, geminiModel, hasGeminiApiKey } from "@/lib/gemini";
import { SYSTEM_PROMPT } from "@/lib/prompts";
import type { GeneratedFiles } from "@/types";

function getErrorMessage(error: unknown) {
  if (!(error instanceof Error)) {
    return "Generation failed";
  }

  try {
    const parsed = JSON.parse(error.message) as {
      error?: { message?: string; status?: string };
    };

    return parsed.error?.message || error.message;
  } catch {
    return error.message;
  }
}

export async function POST(req: Request) {
  try {
    if (!hasGeminiApiKey()) {
      return NextResponse.json(
        { error: "Set GEMINI_API_KEY in .env.local and restart the dev server." },
        { status: 500 },
      );
    }

    const body = (await req.json()) as { prompt?: string };

    if (!body.prompt?.trim()) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 },
      );
    }

    const response = await gemini.models.generateContent({
      model: geminiModel,
      contents: `${SYSTEM_PROMPT}\n\nUser prompt:\n${body.prompt}`,
      config: {
        temperature: 0.7,
        responseMimeType: "application/json",
      },
    });

    const content = response.text;
    const parsed = JSON.parse(content || "{}") as { files?: GeneratedFiles };

    return NextResponse.json({ files: parsed.files || {} });
  } catch (error: unknown) {
    const message = getErrorMessage(error);

    console.error(error);

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
