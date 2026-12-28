import { NextResponse } from "next/server";
import { complete } from "../../lib/llm";

const topicPrompt = "Write a joke about the following topic and send it without additional text: ";
const randomPrompt = "Write a joke about any topic and send it without additional text";

async function joke(prompt: string) {
  if (!process.env.LLM_API_KEY && !process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set");
  }
  return complete(prompt);
}

export async function GET() {
  try {
    return NextResponse.json({ message: await joke(randomPrompt) });
  } catch {
    return NextResponse.json({ error: "Could not generate a joke" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { topic } = (await req.json()) as { topic?: string };
    return NextResponse.json({ message: await joke(topicPrompt + (topic ?? "")) });
  } catch {
    return NextResponse.json({ error: "Could not generate a joke" }, { status: 500 });
  }
}
