import { randomUUID } from "node:crypto";
import { sql } from "@/lib/db";
import { cleanText, clientKey, rateLimit } from "@/lib/guard";

export const dynamic = "force-dynamic";

type Entry = {
  id: string;
  name: string;
  message: string;
  created_at: string;
};

export async function GET() {
  const entries = await sql<Entry>(
    "select id, name, message, created_at from guestbook_entries order by created_at desc limit 100",
  );
  return Response.json(
    { entries },
    { headers: { "cache-control": "no-store" } },
  );
}

export async function POST(request: Request) {
  if (!rateLimit(`guestbook:${clientKey(request)}`, 6, 10 * 60 * 1000)) {
    return Response.json({ error: "Please wait a few minutes before signing again." }, { status: 429 });
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Please send a name and a message." }, { status: 400 });
  }

  if (cleanText(body.website, 80) !== "") {
    return Response.json({ ok: true });
  }

  const name = cleanText(body.name, 60);
  const message = cleanText(body.message, 500);
  if (name.length < 1 || message.length < 1) {
    return Response.json({ error: "Please add your name and a message." }, { status: 400 });
  }

  const id = randomUUID();
  await sql(
    "insert into guestbook_entries (id, name, message) values ($1, $2, $3)",
    [id, name, message],
  );
  const [entry] = await sql<Entry>(
    "select id, name, message, created_at from guestbook_entries where id = $1",
    [id],
  );
  return Response.json({ entry }, { status: 201, headers: { "cache-control": "no-store" } });
}
