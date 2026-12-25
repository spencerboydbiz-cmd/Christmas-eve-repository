import { sql } from "@/lib/db";
import { clientKey, rateLimit } from "@/lib/guard";
import { REACTIONS, type ReactionId } from "@/lib/content";

export const dynamic = "force-dynamic";

const allowed = new Set<string>(REACTIONS.map((reaction) => reaction.id));

type ReactionRow = { emoji: string; count: number };

async function readCounts() {
  const rows = await sql<ReactionRow>("select emoji, count from premiere_reactions");
  const counts: Record<ReactionId, number> = {
    heart: 0,
    tree: 0,
    tear: 0,
    cheers: 0,
  };
  for (const row of rows) {
    if (allowed.has(row.emoji)) {
      counts[row.emoji as ReactionId] = Number(row.count) || 0;
    }
  }
  return counts;
}

export async function GET() {
  return Response.json({ counts: await readCounts() }, { headers: { "cache-control": "no-store" } });
}

export async function POST(request: Request) {
  if (!rateLimit(`reactions:${clientKey(request)}`, 40, 10 * 60 * 1000)) {
    return Response.json({ error: "Please wait a moment before reacting again." }, { status: 429 });
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Unknown reaction." }, { status: 400 });
  }

  const emoji = typeof body.emoji === "string" ? body.emoji : "";
  if (!allowed.has(emoji)) {
    return Response.json({ error: "Unknown reaction." }, { status: 400 });
  }

  await sql(
    "insert into premiere_reactions (emoji, count) values ($1, 1) on conflict (emoji) do update set count = premiere_reactions.count + 1",
    [emoji],
  );

  return Response.json({ counts: await readCounts() }, { headers: { "cache-control": "no-store" } });
}
