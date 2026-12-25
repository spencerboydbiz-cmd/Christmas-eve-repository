"use client";

import { FormEvent, useEffect, useState } from "react";
import { REACTIONS, type ReactionId } from "@/lib/content";

type Entry = {
  id: string;
  name: string;
  message: string;
  created_at: string;
};

const emptyCounts: Record<ReactionId, number> = {
  heart: 0,
  tree: 0,
  tear: 0,
  cheers: 0,
};

export function Guestbook() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [counts, setCounts] = useState(emptyCounts);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function refresh() {
    const [guestRes, reactionRes] = await Promise.all([
      fetch("/api/guestbook", { cache: "no-store" }),
      fetch("/api/reactions", { cache: "no-store" }),
    ]);
    if (guestRes.ok) {
      const data = (await guestRes.json()) as { entries: Entry[] };
      setEntries(data.entries ?? []);
    }
    if (reactionRes.ok) {
      const data = (await reactionRes.json()) as { counts: Record<ReactionId, number> };
      setCounts({ ...emptyCounts, ...data.counts });
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function react(emoji: ReactionId) {
    const response = await fetch("/api/reactions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ emoji }),
    });
    if (response.ok) {
      const data = (await response.json()) as { counts: Record<ReactionId, number> };
      setCounts({ ...emptyCounts, ...data.counts });
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    const response = await fetch("/api/guestbook", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, message, website }),
    });
    const data = (await response.json().catch(() => ({}))) as { error?: string };
    setSaving(false);
    if (!response.ok) {
      setError(data.error || "The guestbook could not save that note.");
      return;
    }
    setName("");
    setMessage("");
    await refresh();
  }

  return (
    <div className="guestbook-panel">
      <div>
        <p className="section-lead">Tap a reaction for the premiere. Counts stay with the family page after a reload.</p>
        <div className="reaction-row">
          {REACTIONS.map((reaction) => (
            <button
              key={reaction.id}
              className="reaction-btn"
              type="button"
              onClick={() => void react(reaction.id)}
              aria-label={`${reaction.label} reaction`}
            >
              <span aria-hidden="true">{reaction.emoji}</span>
              <span className="count">{counts[reaction.id]}</span>
            </button>
          ))}
        </div>
        <form className="guest-form" onSubmit={(event) => void onSubmit(event)}>
          <label>
            Your name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={60}
              autoComplete="name"
              required
            />
          </label>
          <label>
            Message
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={500}
              required
            />
          </label>
          <label className="hp">
            Website
            <input value={website} onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off" />
          </label>
          {error ? <p className="form-error">{error}</p> : null}
          <button className="gold-btn" type="submit" disabled={saving}>
            {saving ? "Saving…" : "Sign the guestbook"}
          </button>
        </form>
      </div>
      <div className="entry-list">
        {entries.length === 0 ? (
          <p className="section-lead">Be the first to leave a note for the family.</p>
        ) : (
          entries.map((entry) => (
            <article className="entry" key={entry.id}>
              <strong>{entry.name}</strong>
              <time dateTime={entry.created_at}>{new Date(entry.created_at).toLocaleString()}</time>
              <p>{entry.message}</p>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
