import Anthropic from "@anthropic-ai/sdk";

const MODEL = process.env.AI_MODEL || "claude-sonnet-5-5";
const client = process.env.ANTHROPIC_API_KEY
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

const SYSTEM = `You analyze customer feedback. Respond with ONLY a JSON object, no markdown:
{"sentiment":"positive|neutral|negative","score":<number from -1 to 1>,"summary":"<one sentence>","topics":["<1-4 short topics>"],"reply":"<a polite 2-3 sentence reply to the customer>"}`;

export async function analyze(text) {
  if (!client) return fallback(text);
  try {
    const res = await client.messages.create({
      model: MODEL,
      max_tokens: 600,
      system: SYSTEM,
      messages: [{ role: "user", content: text }],
    });
    const raw = res.content.filter((b) => b.type === "text").map((b) => b.text).join("");
    const data = JSON.parse(raw.replace(/```json|```/g, "").trim());
    return {
      sentiment: ["positive", "neutral", "negative"].includes(data.sentiment) ? data.sentiment : "neutral",
      score: Math.max(-1, Math.min(1, Number(data.score) || 0)),
      summary: String(data.summary || ""),
      topics: Array.isArray(data.topics) ? data.topics.slice(0, 4).map(String) : [],
      reply: String(data.reply || ""),
      engine: MODEL,
    };
  } catch (err) {
    console.error("Model call failed, using fallback:", err.message);
    return fallback(text);
  }
}

// Offline keyword analyzer so the app runs without an API key.
function fallback(text) {
  const pos = ["love", "great", "excellent", "fast", "easy", "amazing", "helpful", "good", "happy"];
  const neg = ["slow", "broken", "bad", "terrible", "bug", "crash", "refund", "angry", "worst", "confusing"];
  const t = text.toLowerCase();
  const p = pos.filter((w) => t.includes(w)).length;
  const n = neg.filter((w) => t.includes(w)).length;
  const score = p + n === 0 ? 0 : (p - n) / (p + n);
  const sentiment = score > 0.2 ? "positive" : score < -0.2 ? "negative" : "neutral";
  return {
    sentiment,
    score,
    summary: text.split(/[.!?]/)[0].trim().slice(0, 140) || "No summary available.",
    topics: [...pos, ...neg].filter((w) => t.includes(w)).slice(0, 4),
    reply:
      sentiment === "negative"
        ? "Thank you for telling us about this. We're sorry about the experience and are looking into it now."
        : "Thank you for your feedback. We're glad to hear from you and will keep improving.",
    engine: "keyword-fallback",
  };
}
