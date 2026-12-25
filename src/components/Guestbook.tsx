"use client";

import { FormEvent, useEffect, useState } from "react";
import { REACTIONS, type ReactionId } from "@/lib/content";

type Entry = {
  id: string;
  name: string;
  message: string;
  created_at: string;
};

const GUESTBOOK_KEY = "smith-premiere-guestbook";
const REACTIONS_KEY = "smith-premiere-reactions";

const emptyCounts: Record<ReactionId, number> = {
  heart: 0,
  tree: 0,
  tear: 0,
  cheers: 0,
};

function readEntries(): Entry[] {
  try {
    const raw = localStorage.getItem(GUESTBOOK_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Entry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readCounts(): Record<ReactionId, number> {
  try {
    const raw = localStorage.getItem(REACTIONS_KEY);
    if (!raw) return emptyCounts;
    return { ...emptyCounts, ...(JSON.parse(raw) as Partial<Record<ReactionId, number>>) };
  } catch {
    return emptyCounts;
  }
}

function cleanText(value: string, max: number) {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
}

export function Guestbook() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [counts, setCounts] = useState(emptyCounts);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setEntries(readEntries());
    setCounts(readCounts());
  }, []);

  function react(emoji: ReactionId) {
    const next = { ...readCounts(), [emoji]: (readCounts()[emoji] ?? 0) + 1 };
    localStorage.setItem(REACTIONS_KEY, JSON.stringify(next));
    setCounts(next);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (cleanText(website, 80) !== "") return;
    const cleanName = cleanText(name, 60);
    const cleanMessage = cleanText(message, 500);
    if (!cleanName || !cleanMessage) {
      setError("Please add your name and a message.");
      return;
    }
    const next: Entry[] = [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: cleanName,
        message: cleanMessage,
        created_at: new Date().toISOString(),
      },
      ...readEntries(),
    ].slice(0, 100);
    localStorage.setItem(GUESTBOOK_KEY, JSON.stringify(next));
    setEntries(next);
    setName("");
    setMessage("");
  }

  return (
    <div className="guestbook-panel">
      <div>
        <p className="section-lead">Tap a reaction for the premiere. Counts stay with this page after a reload.</p>
        <div className="reaction-row">
          {REACTIONS.map((reaction) => (
            <button
              key={reaction.id}
              className="reaction-btn"
              type="button"
              onClick={() => react(reaction.id)}
              aria-label={`${reaction.label} reaction`}
            >
              <span aria-hidden="true">{reaction.emoji}</span>
              <span className="count">{counts[reaction.id]}</span>
            </button>
          ))}
        </div>
        <form className="guest-form" onSubmit={onSubmit}>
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
          <button className="gold-btn" type="submit">
            Sign the guestbook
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
