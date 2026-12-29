import { afterEach, expect, it, vi } from "vitest";
import { chat } from "./chat";
import { ChatLimit } from "./index";

const origin = "https://example.org";
const service = {
  origin, authorize: async () => true, allow: async () => true,
  index: async () => [
    { title: "Puvinthar", href: "#home", text: "AI Engineer" },
    { title: "Epoch Zero", href: "#epoch-zero", text: "Team of four" },
    { title: "Agent security engineering", href: "#lab", text: "Security\n\nRead only",
      paper: { title: "AgentDojo", url: "https://arxiv.org/abs/2406.13352" } },
  ],
};
const request = (question: string, site = origin) => new Request(origin + "/chat", {
  method: "POST", headers: { origin: site, "Content-Type": "application/json" },
  body: JSON.stringify({ question }),
});

afterEach(() => { vi.unstubAllGlobals(); });

it("checks origin, validation, verification and quota before retrieval", async () => {
  const index = vi.fn(service.index);
  const options = { ...service, index };
  expect((await chat(request("Hi", "https://other.test"), options)).status).toBe(403);
  expect((await chat(request("x".repeat(501)), options)).status).toBe(400);
  expect((await chat(request("x".repeat(9000)), options)).status).toBe(400);
  expect((await chat(request("Hi"), { ...options, authorize: async () => false })).status).toBe(403);
  expect((await chat(request("Hi"), { ...options, allow: async () => false })).status).toBe(429);
  expect(index).not.toHaveBeenCalled();
});

it("uses the published record when generation fails", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 429 })));
  const reply = await chat(request("Explain Epoch Zero"), { ...service, key: "test" });
  expect(await reply.json()).toMatchObject({ mode: "portfolio", answer: expect.stringContaining("Team of four") });
});

it("keeps the persona separate from the visitor message and resolves citations server-side", async () => {
  const generate = vi.fn().mockResolvedValue(Response.json({
    choices: [{ message: { content: JSON.stringify({ answer: "We worked as a team of four.", ids: [0] }) } }],
  }));
  vi.stubGlobal("fetch", generate);
  const reply = await chat(request("Explain Epoch Zero"), { ...service, key: "fixture-only" });
  const { body } = generate.mock.calls[0][1];
  expect(body).not.toContain("fixture-only");
  expect(JSON.parse(body).messages[0].content).toContain("first-person");
  expect(await reply.json()).toMatchObject({ mode: "groq", sources: [{ title: "Epoch Zero", url: "#epoch-zero" }] });
});

it("sends only the selected topic and links to a returned DOI", async () => {
  const search = vi.fn().mockResolvedValue(Response.json({
    message: { items: [{ DOI: "10.1234/test", title: ["A study"] }, { DOI: "invalid" }] },
  }));
  vi.stubGlobal("fetch", search);
  const reply = await chat(request("Find papers on agent security for someone@example.org"), service);
  expect(String(search.mock.calls[0][0])).not.toContain("example.org");
  expect(await reply.json()).toMatchObject({ mode: "crossref", sources: [{ title: "A study", url: "https://doi.org/10.1234/test" }] });
});

it("limits each visitor and enforces the site total", async () => {
  let record = { day: Math.floor(Date.now() / 86400000), count: 84 };
  const limit = new ChatLimit({ storage: {
    async get() { return record; }, async put(_, value) { record = value; },
  } });
  const attempt = (visitor: string) => limit.fetch(new Request(origin, { headers: { Visitor: visitor } }));
  for (let i = 0; i < 5; i++) expect((await attempt("a")).status).toBe(204);
  expect((await attempt("a")).status).toBe(429);
  expect((await attempt("b")).status).toBe(204);
  expect(record.count).toBe(84);
  const reserve = () => limit.fetch(new Request(origin + "/ai", { headers: { Visitor: "a" } }));
  const batch = await Promise.all(Array.from({ length: 7 }, reserve));
  expect(batch.map(response => response.status)).toEqual([204, 204, 204, 204, 204, 204, 429]);
  expect(record.count).toBe(90);
  expect((await attempt("c")).status).toBe(204);
});

it("uses the earlier project for a follow-up without a provider", async () => {
  const followUp = new Request(origin + "/chat", {
    method: "POST", headers: { origin, "Content-Type": "application/json" },
    body: JSON.stringify({ question: "Tell me more", previous: ["Explain Epoch Zero"] }),
  });
  const reply = await chat(followUp, service);
  expect(await reply.json()).toMatchObject({ sources: [{ title: "Epoch Zero", url: "#epoch-zero" }] });
});

it("does not infer private facts from public records", async () => {
  const reply = await chat(request("What is your salary?"), service);
  expect(await reply.json()).toMatchObject({ answer: expect.stringContaining("couldn’t find") });
});

it("prioritizes the topic over the word about", async () => {
  const index = async () => [
    { title: "About", href: "#about", text: "General background" },
    { title: "Climate and greener software", href: "#lab", text: "Measuring energy use" },
  ];
  const reply = await chat(request("How do you think about climate change?"), { ...service, index });
  expect(await reply.json()).toMatchObject({ answer: expect.stringContaining("energy use") });
});

it("greets visitors without reciting a profile or repeating the last greeting", async () => {
  const first = await (await chat(request("hi"), service)).json();
  expect(first).toMatchObject({ mode: "social", sources: [] });
  const next = new Request(origin + "/chat", {
    method: "POST", headers: { origin, "Content-Type": "application/json" },
    body: JSON.stringify({ question: "hey!", previous: ["hi"], replies: [first.answer] }),
  });
  expect((await (await chat(next, service)).json()).answer).not.toBe(first.answer);
});

it("looks up explicit public topics without sending chat history", async () => {
  const lookup = vi.fn().mockResolvedValue(Response.json({ pages: [
    { title: "Green computing", key: "Green_computing", description: "Sustainable computing" },
  ] }));
  vi.stubGlobal("fetch", lookup);
  const reply = await chat(request("Search the web for green computing"), service);
  expect(await reply.json()).toMatchObject({ mode: "web", sources: [{ url: "https://en.wikipedia.org/wiki/Green_computing" }] });
  expect(lookup.mock.calls[0][0].searchParams.get("q")).toBe("green computing");
});

it("keeps small talk and quota fallback available without sending messages to Groq", async () => {
  const remote = vi.fn();
  vi.stubGlobal("fetch", remote);
  const allow = vi.fn(async (kind: string) => kind === "visit");
  const options = { ...service, key: "test", allow };
  expect((await (await chat(request("Hey!"), options)).json()).mode).toBe("social");
  expect(allow.mock.calls).toEqual([["visit"]]);
  expect((await (await chat(request("Explain Epoch Zero"), options)).json()).mode).toBe("portfolio");
  expect(remote).not.toHaveBeenCalled();
});

it("reuses only public first-turn answers and invalidates them on content edits", async () => {
  const remote = vi.fn(async () => Response.json({
    choices: [{ message: { content: JSON.stringify({ answer: "We worked together.", ids: [0] }) } }],
  }));
  vi.stubGlobal("fetch", remote);
  const options = { ...service, key: "test" };
  const prompt = "How did the team build Epoch Zero?";
  await chat(request(prompt), options);
  await chat(request(prompt), options);
  expect(remote).toHaveBeenCalledTimes(1);
  expect(JSON.stringify(remote.mock.calls)).not.toContain("AgentDojo");
  const follow = new Request(origin, { method: "POST", headers: { origin, "Content-Type": "application/json" },
    body: JSON.stringify({ question: prompt, previous: ["About my study"] }) });
  await chat(follow, options);
  expect(remote).toHaveBeenCalledTimes(2);
  const updated = await service.index();
  updated[1].text = "New project notes";
  await chat(request(prompt), { ...options, index: async () => updated });
  expect(remote).toHaveBeenCalledTimes(3);
});

it("rejects repetitive spam before loading the index", async () => {
  const index = vi.fn(service.index);
  expect((await chat(request("a".repeat(60)), { ...service, index })).status).toBe(400);
  expect(index).not.toHaveBeenCalled();
});
