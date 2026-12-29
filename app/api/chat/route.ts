import { chatIndex } from "@/lib/content/chat";
import { chat } from "@/worker/chat";
import { ChatLimit } from "@/worker";

// Loopback preview only. The public site uses the Turnstile-protected Worker.
let total: { day: number; count: number } | undefined;
const limit = new ChatLimit({ storage: {
  async get() { return total; },
  async put(_, value) { total = value; },
} });

export async function POST(request: Request) {
  const host = request.headers.get("host");
  if (process.env.VERCEL || !host || !/^(127\.0\.0\.1|localhost):\d+$/.test(host)
    || (process.env.NODE_ENV !== "development" && process.env.CHAT_LOCAL !== "true")) {
    return new Response(null, { status: 404 });
  }
  return chat(request, {
    origin: "http://" + host,
    key: process.env.GROQ_API_KEY?.trim(),
    authorize: async () => true,
    allow: async kind => (await limit.fetch(new Request("http://localhost/" + kind, { headers: { Visitor: "local" } }))).ok,
    index: async () => chatIndex(),
  });
}
