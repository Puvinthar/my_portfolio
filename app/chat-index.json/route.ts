import { chatIndex } from "@/lib/content/chat";

export const dynamic = "force-static";

export function GET() {
  return Response.json(chatIndex());
}
