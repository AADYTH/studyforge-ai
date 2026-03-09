import { Hono } from "hono";
import { GoogleGenAI } from "@google/genai";

interface AppEnv {
  GEMINI_API_KEY: string;
}

const app = new Hono<{ Bindings: AppEnv }>();

interface StudyMaterials {
  notes: string[];
  questions: { question: string; answer: string }[];
  flashcards: { front: string; back: string }[];
}

const SYSTEM_PROMPT = `You are an expert educational content creator. Based on the provided topic or study material, generate comprehensive study materials.

Requirements:
- Generate 5-8 concise, key point notes that capture the most important concepts
- Generate 5-6 exam-style questions with detailed answers (mix of conceptual and application-based)
- Generate 6-8 flashcards for memorization (key terms, definitions, concepts)
- Make the content suitable for exam preparation
- Keep notes brief but informative (1-2 sentences each)
- Make questions progressively more challenging
- Flashcard fronts should be short prompts, backs should be concise answers`;

const responseSchema = {
  type: "object" as const,
  properties: {
    notes: {
      type: "array" as const,
      items: { type: "string" as const }
    },
    questions: {
      type: "array" as const,
      items: {
        type: "object" as const,
        properties: {
          question: { type: "string" as const },
          answer: { type: "string" as const }
        },
        required: ["question", "answer"]
      }
    },
    flashcards: {
      type: "array" as const,
      items: {
        type: "object" as const,
        properties: {
          front: { type: "string" as const },
          back: { type: "string" as const }
        },
        required: ["front", "back"]
      }
    }
  },
  required: ["notes", "questions", "flashcards"]
};

app.post("/api/generate", async (c) => {
  try {
    const formData = await c.req.formData();
    const topic = formData.get("topic") as string | null;
    const pdfFile = formData.get("pdf") as File | null;

    const ai = new GoogleGenAI({ apiKey: c.env.GEMINI_API_KEY });

    let response;

    if (pdfFile) {
      // Handle PDF - send directly to Gemini which can process PDFs natively
      const arrayBuffer = await pdfFile.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
let binary = "";
for (let i = 0; i < bytes.length; i++) {
  binary += String.fromCharCode(bytes[i]);
}
const base64Data = btoa(binary);

      response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          {
            role: "user",
            parts: [
              {
                inlineData: {
                  mimeType: "application/pdf",
                  data: base64Data
                }
              },
              {
                text: "Based on this PDF document, generate comprehensive study materials including notes, exam questions with answers, and flashcards."
              }
            ]
          }
        ],
        config: {
          systemInstruction: SYSTEM_PROMPT,
          responseMimeType: "application/json",
          responseSchema: responseSchema,
          thinkingConfig: {
            thinkingBudget: 0
          }
        }
      });
    } else if (topic) {
      // Handle text topic
      response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Generate study materials for the following topic:\n\n${topic}`,
        config: {
          systemInstruction: SYSTEM_PROMPT,
          responseMimeType: "application/json",
          responseSchema: responseSchema,
          thinkingConfig: {
            thinkingBudget: 0
          }
        }
      });
    } else {
      return c.json({ error: "Please provide a topic or upload a PDF" }, 400);
    }

    const materials: StudyMaterials = JSON.parse(response.text || "{}");

    // Validate the response
    if (!materials.notes?.length || !materials.questions?.length || !materials.flashcards?.length) {
      return c.json({ error: "Failed to generate complete study materials. Please try again." }, 500);
    }

    return c.json(materials);
  } catch (error) {
    console.error("Generation error:", error);
    return c.json({ error: "Failed to generate study materials. Please try again." }, 500);
  }
});

export default app;
