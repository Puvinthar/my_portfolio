import { chat, indexSchema } from "./chat";

type Env = {
  SITE_ORIGIN: string;
  GROQ_API_KEY: string;
  TURNSTILE_SECRET_KEY: string;
  CHAT_LIMIT: {
    idFromName(name: string): unknown;
    get(id: unknown): { fetch(request: Request): Promise<Response> };
  };
};

type Counter = { day: number; count: number };
type Store = {
  get(key: string): Promise<Counter | undefined>;
  put(key: string, value: Counter): Promise<void>;
};

// One Durable Object for the site. Only the daily total persists. IPs are discarded each minute.
export class ChatLimit {
  private storage: Store;
  private minute = -1;
  private pending = Promise.resolve();
  private visits = new Map<string, number>();

  constructor(state: { storage: Store }) {
    this.storage = state.storage;
  }

  async fetch(request: Request) {
    const ip = request.headers.get("Visitor");
    const minute = Math.floor(Date.now() / 60000);
    if (this.minute !== minute) {
      this.minute = minute;
      this.visits.clear();
    }
    if (!ip) return new Response(null, { status: 403 });
    if (new URL(request.url).pathname !== "/ai") {
      const used = this.visits.get(ip) ?? 0;
      if (used >= 5) return new Response(null, { status: 429 });
      this.visits.set(ip, used + 1);
      return new Response(null, { status: 204 });
    }

    // Serialize reservations even when two cold requests arrive at the daily boundary.
    const reserve = this.pending.then(async () => {
      const day = Math.floor(Date.now() / 86400000);
      const record = await this.storage.get("total");
      const count = record?.day === day ? record.count : 0;
      if (count >= 90) return new Response(null, { status: 429 });
      await this.storage.put("total", { day, count: count + 1 });
      return new Response(null, { status: 204 });
    });
    this.pending = reserve.then(() => undefined, () => undefined);
    return reserve;
  }
}

async function verify(env: Env, ip: string, token?: string) {
  if (!token || !ip || !env.TURNSTILE_SECRET_KEY) return false;
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST", signal: AbortSignal.timeout(5000), redirect: "error",
    body: new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: ip }),
  });
  if (!response.ok) return false;
  const result = await response.json();
  return result.success === true && result.action === "chat" && result.hostname === new URL(env.SITE_ORIGIN).hostname;
}

const worker = {
  async fetch(request: Request, env: Env) {
    if (new URL(request.url).pathname !== "/chat") return new Response(null, { status: 404 });
    const ip = request.headers.get("CF-Connecting-IP") ?? "";
    return chat(request, {
      origin: env.SITE_ORIGIN,
      key: env.GROQ_API_KEY,
      authorize: token => verify(env, ip, token),
      async allow(kind) {
        const limit = env.CHAT_LIMIT.get(env.CHAT_LIMIT.idFromName("portfolio"));
        return (await limit.fetch(new Request("https://counter/" + kind, { headers: { Visitor: ip } }))).ok;
      },
      async index() {
        const response = await fetch(new URL("/chat-index.json", env.SITE_ORIGIN), {
          signal: AbortSignal.timeout(5000), redirect: "error",
        });
        if (!response.ok) return [];
        return indexSchema.parse(await response.json());
      },
    });
  },
};

export default worker;
