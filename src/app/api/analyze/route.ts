import { NextRequest, NextResponse } from "next/server";
import { analyzeSkinImage } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { base64Image, language } = await req.json();
    const result = await analyzeSkinImage(base64Image, language ?? "English");
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: true, errorMessage: "Analysis failed. Please try again." },
      { status: 500 }
    );
  }
}
