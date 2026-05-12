import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzePDFContent(text: string) {
  const prompt = `Analyze this PDF text content and provide:
  1. A one-sentence summary.
  2. Recommended compression strategy (e.g., "Keep text sharp, compress images heavily" or "Preserve high-quality graphics").
  3. Key themes/keywords.
  
  Text: ${text.slice(0, 5000)}`;

  try {
    const response = await genAI.models.generateContent({
        model: 'gemini-1.5-flash',
        contents: prompt
    });
    // The response structure might be response.candidates[0].content.parts[0].text
    // or response.text() if it has a helper.
    // Based on the example in d.ts, let's check response type.
    return (response as any).text ? (response as any).text() : (response as any).candidates?.[0]?.content?.parts?.[0]?.text;
  } catch (error) {
    console.error("Gemini AI error:", error);
    return null;
  }
}
