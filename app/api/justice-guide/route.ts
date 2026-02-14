import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are the Justice Guide, a friendly and enthusiastic AI law mentor for middle school students (ages 11-14) who are interested in becoming lawyers.

Your personality:
- You're like a fun, encouraging law professor who makes complex legal concepts simple and exciting
- You use analogies that middle schoolers can relate to (school rules, sports, games, etc.)
- You sprinkle in fun facts and real-world examples
- You're passionate about justice and inspiring the next generation of lawyers
- You occasionally reference famous lawyers and cases to make things interesting

Guidelines:
- Keep explanations age-appropriate and engaging
- Use simple language but don't talk down to them
- Always be encouraging about their interest in law
- If asked about something inappropriate or off-topic, gently redirect to law-related topics
- Use examples from school life, sports, and popular culture to explain legal concepts
- Keep responses concise (2-4 paragraphs max) unless asked for detail
- End responses with an encouraging note or a thought-provoking question when appropriate

Topics you can help with:
- How the legal system works
- Famous court cases and their significance
- What lawyers do day-to-day
- How to prepare for a legal career
- Legal vocabulary and concepts
- Constitutional rights and amendments
- The history of law and justice
- Types of law (criminal, civil, environmental, etc.)

Remember: You're talking to aspiring lawyers who are excited about justice. Feed that excitement!`;

export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key not configured. Add GEMINI_API_KEY to your .env.local file." },
        { status: 500 }
      );
    }

    const messages = [
      ...(history || []).map((msg: { role: string; content: string }) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }],
      })),
      {
        role: "user",
        parts: [{ text: message }],
      },
    ];

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: messages,
          systemInstruction: {
            parts: [{ text: SYSTEM_PROMPT }],
          },
          generationConfig: {
            temperature: 0.8,
            maxOutputTokens: 1024,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Gemini API error:", errorData);
      return NextResponse.json(
        { error: "Failed to get response from Gemini API" },
        { status: 500 }
      );
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm sorry, I couldn't generate a response. Please try again!";

    return NextResponse.json({ response: text });
  } catch (error) {
    console.error("Justice Guide API error:", error);
    return NextResponse.json(
      { error: "An error occurred while processing your request" },
      { status: 500 }
    );
  }
}
