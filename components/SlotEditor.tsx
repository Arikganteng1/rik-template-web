"use client";

import { ChangeEvent, useState } from "react";

type AspectRatio = "9:16" | "1:1" | "16:9";

interface SlotEditorProps {
  initialAspectRatio?: string | null;
  initialText?: string;
}

const aspectClasses: Record<AspectRatio, string> = {
  "9:16": "aspect-[9/16]",
  "1:1": "aspect-square",
  "16:9": "aspect-video",
};

export default function SlotEditor({
  initialAspectRatio,
  initialText = "",
}: SlotEditorProps) {
  const supportedRatios: AspectRatio[] = ["9:16", "1:1", "16:9"];
  const startingRatio = supportedRatios.includes(
    initialAspectRatio as AspectRatio,
  )
    ? (initialAspectRatio as AspectRatio)
    : "9:16";

  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(startingRatio);
  const [photoUrl, setPhotoUrl] = useState("");
  const [showText, setShowText] = useState(true);
  const [text, setText] = useState(initialText);

  function handlePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPhotoUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return URL.createObjectURL(file);
    });
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
      <div className="flex min-h-[560px] items-center justify-center rounded-3xl border border-white/10 bg-zinc-950 p-6">
        <div
          className={`relative w-full max-w-[420px] overflow-hidden rounded-2xl bg-zinc-900 ${aspectClasses[aspectRatio]}`}
        >
          {photoUrl ? (
            // Preview is intentionally a blob URL chosen by the user.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photoUrl}
              alt="Preview foto slot"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-zinc-500">
              Pilih foto untuk slot
            </div>
          )}

          {showText && text ? (
            <div className="absolute inset-x-5 bottom-20 rounded-xl bg-black/45 px-4 py-3 text-center text-lg font-semibold text-white backdrop-blur">
              {text}
            </div>
          ) : null}

          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-md border border-white/30 bg-black/55 px-3 py-1 text-sm font-bold tracking-wider text-white backdrop-blur">
            ARIK[TGY]
          </span>
        </div>
      </div>

      <aside className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-5">
        <div>
          <label className="mb-2 block text-sm font-medium">Aspek rasio</label>
          <div className="grid grid-cols-3 gap-2">
            {supportedRatios.map((ratio) => (
              <button
                key={ratio}
                type="button"
                onClick={() => setAspectRatio(ratio)}
                className={`rounded-xl border px-2 py-2 text-sm transition ${
                  aspectRatio === ratio
                    ? "border-violet-400 bg-violet-500/20 text-violet-200"
                    : "border-white/10 text-zinc-300 hover:border-white/25"
                }`}
              >
                {ratio}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="photo-slot" className="mb-2 block text-sm font-medium">
            Foto slot
          </label>
          <input
            id="photo-slot"
            type="file"
            accept="image/*"
            onChange={handlePhoto}
            className="block w-full text-sm text-zinc-400 file:mr-3 file:rounded-lg file:border-0 file:bg-violet-500 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white"
          />
        </div>

        <label className="flex items-center justify-between rounded-xl border border-white/10 p-3 text-sm">
          Tampilkan teks
          <input
            type="checkbox"
            checked={showText}
            onChange={(event) => setShowText(event.target.checked)}
            className="h-4 w-4 accent-violet-500"
          />
        </label>

        {showText ? (
          <div>
            <label htmlFor="slot-text" className="mb-2 block text-sm font-medium">
              Teks
            </label>
            <textarea
              id="slot-text"
              rows={4}
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="Tambahkan teks..."
              className="w-full resize-none rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm outline-none focus:border-violet-400"
            />
          </div>
        ) : null}

        <p className="text-xs text-zinc-500">
          Watermark: ARIK[TGY] · berlaku sebagai default pada slot.
        </p>
      </aside>
    </section>
  );
}
