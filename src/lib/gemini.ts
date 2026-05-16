import { GoogleGenerativeAI } from "@google/generative-ai";

// Supported conditions - never go outside this list
const SUPPORTED_CONDITIONS = [
  "Acne", "Eczema", "Psoriasis", "Rosacea", "Rash",
  "Fungal Infection", "Allergic Reaction", "Dry Skin",
  "Vitiligo", "Melasma", "Hives", "Contact Dermatitis"
];

export interface ScanResult {
  condition: string;
  confidence: number;
  severity: "Mild" | "Moderate" | "Severe" | "Unknown";
  description: string;
  recommendations: string[];
  disclaimer: string;
  isValidSkinImage: boolean;
  error?: boolean;
  errorMessage?: string;
}

// This is what we return if ANYTHING goes wrong - app never crashes
const FALLBACK_RESULT: ScanResult = {
  condition: "Analysis Unavailable",
  confidence: 0,
  severity: "Unknown",
  description: "We could not analyze this image right now. Please try again with a clearer, well-lit photo of the affected skin area.",
  recommendations: [
    "Try again with a clearer image",
    "Make sure the skin area is well-lit",
    "Consult a dermatologist directly for accurate diagnosis"
  ],
  disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
  isValidSkinImage: false,
  error: true,
  errorMessage: "Service temporarily unavailable"
};

export async function analyzeSkinImage(
  base64Image: string,
  language: string = "English"
): Promise<ScanResult> {
  
  // Validate input before even calling API
  if (!base64Image || base64Image.length < 100) {
    return { ...FALLBACK_RESULT, errorMessage: "Invalid image data" };
  }

  if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
    return { ...FALLBACK_RESULT, errorMessage: "API not configured" };
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
You are a preliminary skin condition analysis AI assistant. Your ONLY job is to analyze skin images.

STRICT RULES:
1. Only identify from this exact list: ${SUPPORTED_CONDITIONS.join(", ")}
2. If the image is NOT a skin photo, return isValidSkinImage: false
3. NEVER invent conditions not in the list above
4. NEVER give a definitive medical diagnosis
5. ALWAYS include the disclaimer
6. Respond in ${language} language
7. Return ONLY valid JSON, no other text

Return this exact JSON structure:
{
  "condition": "exact condition name from the list, or Unknown",
  "confidence": (number 0-100),
  "severity": "Mild" or "Moderate" or "Severe",
  "description": "2-3 sentence description of what you observe",
  "recommendations": ["recommendation 1", "recommendation 2", "recommendation 3"],
  "disclaimer": "Preliminary AI analysis only. Please consult a medical professional.",
  "isValidSkinImage": true or false
}
    `;

    // 15 second timeout - if Gemini takes longer we use fallback
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Request timeout")), 15000)
    );

    const apiPromise = model.generateContent([
      {
        inlineData: {
          mimeType: "image/jpeg",
          data: base64Image
        }
      },
      { text: prompt }
    ]);

    const result = await Promise.race([apiPromise, timeoutPromise]);
    const text = result.response.text().trim();

    // Extract JSON safely
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error("Gemini returned non-JSON:", text);
      return FALLBACK_RESULT;
    }

    const parsed = JSON.parse(jsonMatch[0]) as ScanResult;

    // Validate the condition is from our approved list
    if (parsed.condition !== "Unknown" && !SUPPORTED_CONDITIONS.includes(parsed.condition)) {
      parsed.condition = "Unknown";
      parsed.confidence = 0;
    }

    // Always enforce disclaimer regardless of what Gemini says
    parsed.disclaimer = "Preliminary AI analysis only. Please consult a medical professional.";

    // Clamp confidence to 0-100
    parsed.confidence = Math.max(0, Math.min(100, parsed.confidence));

    return parsed;

  } catch (error: any) {
    console.error("Gemini API error:", error.message);
    
    // Return friendly fallback, never crash
    if (error.message?.includes("timeout")) {
      return { ...FALLBACK_RESULT, errorMessage: "Request timed out. Please try again." };
    }
    if (error.message?.includes("quota")) {
      return { ...FALLBACK_RESULT, errorMessage: "API limit reached. Please try again in a moment." };
    }
    if (error.message?.includes("network") || error.message?.includes("fetch")) {
      return { ...FALLBACK_RESULT, errorMessage: "No internet connection. Please check your network." };
    }
    
    return FALLBACK_RESULT;
  }
}

// Chatbot function for multilingual Q&A about skin conditions
export async function askSkinChatbot(
  question: string,
  language: string = "English",
  conversationHistory: { role: string; text: string }[] = []
): Promise<string> {
  
  if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
    return "Chatbot is currently unavailable. Please consult a dermatologist directly.";
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const systemContext = `
You are a skin health education assistant. You ONLY answer questions about these skin conditions: ${SUPPORTED_CONDITIONS.join(", ")}.
Rules:
- Respond in ${language}
- Never diagnose definitively
- Always end responses with a reminder to consult a professional
- If asked about anything unrelated to skin conditions, politely redirect
- Keep answers concise and clear (2-4 sentences)
- Never prescribe specific medications
    `;

    const historyText = conversationHistory.slice(-4).map(h => `${h.role}: ${h.text}`).join("\n");
    const fullPrompt = `${systemContext}\n\nConversation so far:\n${historyText}\n\nUser asks: ${question}`;

    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("timeout")), 10000)
    );

    const apiPromise = model.generateContent(fullPrompt);
    const result = await Promise.race([apiPromise, timeoutPromise]);
    
    return result.response.text().trim();

  } catch (error) {
    return "I could not process your question right now. Please try again or consult a dermatologist directly.";
  }
}