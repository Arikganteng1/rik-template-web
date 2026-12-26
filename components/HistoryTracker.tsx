"use client";

import { useEffect, useState } from "react";

interface HistoryPreset {
  slug: string;
  title: string;
  href: string;
  openedAt: number;
}

interface HistoryTrackerProps {
  slug: string;
  title: string;
}

const STORAGE_KEY = "rik-template-history";

export default function HistoryTracker({ slug, title }: HistoryTrackerProps) {
  const [history, setHistory] = useState<HistoryPreset[]>([]);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    let existing: HistoryPreset[] = [];

    try {
      existing = stored ? (JSON.parse(stored) as HistoryPreset[]) : [];
    } catch {
      existing = [];
    }

    const nextEntry: HistoryPreset = {
      slug,
      title,
      href: `/t/${encodeURIComponent(slug)}`,
      openedAt: Date.now(),
    };

    const next = [
      nextEntry,
      ...existing.filter((item) => item.slug !== slug),
    ].slice(0, 8);

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    queueMicrotask(() => setHistory(next));
  }, [slug, title]);

  if (history.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="mb-3 text-sm font-semibold text-zinc-300">
        Riwayat preset dibuka
      </h2>
      <div className="flex flex-wrap gap-2">
        {history.map((item) => (
          <a
            key={item.slug}
            href={item.href}
            className="max-w-[220px] truncate rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-300 transition hover:border-violet-400/60"
          >
            {item.title}
          </a>
        ))}
      </div>
    </section>
  );
}
