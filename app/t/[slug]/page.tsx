import Link from "next/link";
import { notFound } from "next/navigation";
import HistoryTracker from "@/components/HistoryTracker";
import SlotEditor from "@/components/SlotEditor";
import { supabase, type TemplateItem } from "@/lib/supabase";

interface DetailPageProps {
  params: Promise<{ slug: string }>;
}

export const instant = false;

function getTitle(item: TemplateItem) {
  return item.title || item.name || "Preset tanpa judul";
}

function getPreview(item: TemplateItem) {
  return item.preview_url || item.thumbnail_url || item.image_url || "";
}

function getDirectUrl(item: TemplateItem) {
  return (
    item.direct_url ||
    item.preset_url ||
    item.link_url ||
    item.download_url ||
    ""
  );
}

export default async function TemplateDetailPage({
  params,
}: DetailPageProps) {
  const { slug } = await params;

  if (!supabase) notFound();

  const { data, error } = await supabase
    .from("templates")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) notFound();

  const item = data as TemplateItem;
  const title = getTitle(item);
  const preview = getPreview(item);
  const directUrl = getDirectUrl(item);

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-5 py-8 sm:px-8">
      <Link
        href="/"
        className="mb-6 inline-flex text-sm text-zinc-400 transition hover:text-white"
      >
        ← Kembali ke katalog
      </Link>

      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
            {item.category || item.app || item.platform || "Preset"}
          </p>
          <h1 className="text-3xl font-bold sm:text-5xl">{title}</h1>
          {item.description ? (
            <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-400">
              {item.description}
            </p>
          ) : null}
        </div>

        {directUrl ? (
          <a
            href={directUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-violet-500 px-5 text-sm font-semibold text-white transition hover:bg-violet-400"
          >
            Buka link preset langsung
          </a>
        ) : null}
      </header>

      {preview ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={preview}
          alt={title}
          className="mb-8 aspect-video w-full rounded-3xl object-cover"
        />
      ) : null}

      <SlotEditor
        initialAspectRatio={item.aspect_ratio}
        initialText={title}
      />

      <HistoryTracker slug={item.slug} title={title} />
    </main>
  );
}
