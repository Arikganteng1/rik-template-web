import Link from "next/link";
import { supabase, type TemplateItem } from "@/lib/supabase";

export const instant = false;

function getTitle(item: TemplateItem) {
  return item.title || item.name || "Preset tanpa judul";
}

function getImage(item: TemplateItem) {
  return item.thumbnail_url || item.preview_url || item.image_url || "";
}

export default async function Home() {
  let templates: TemplateItem[] = [];
  let loadError = "";

  if (supabase) {
    const { data, error } = await supabase
      .from("templates")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      loadError = error.message;
    } else {
      templates = (data as TemplateItem[]) ?? [];
    }
  } else {
    loadError =
      "Konfigurasi Supabase belum tersedia. Tambahkan environment variable.";
  }

  const filteredTemplates = templates.filter((item) => {
    const source = `${item.category || ""} ${item.app || ""} ${item.platform || ""}`.toLowerCase();
    return (
      source.includes("alight") ||
      source.includes("capcut") ||
      !item.category && !item.app && !item.platform
    );
  });

  const channelUrl =
    process.env.NEXT_PUBLIC_WA_CHANNEL_URL ||
    "https://whatsapp.com/channel/0029VbEAb3pHFxP66oemAZ2H";

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-5 py-10 sm:px-8">
      <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-violet-400">
            Rik Template
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Katalog Preset
          </h1>
          <p className="mt-3 max-w-xl text-sm text-zinc-400">
            Koleksi preset Alight Motion dan CapCut.
          </p>
        </div>
        <a
          href={channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center rounded-full bg-emerald-500 px-5 text-sm font-semibold text-white transition hover:bg-emerald-400"
        >
          Saluran WhatsApp
        </a>
      </header>

      {loadError ? (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm text-amber-200">
          {loadError}
        </div>
      ) : null}

      {filteredTemplates.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTemplates.map((item) => {
            const title = getTitle(item);
            const image = getImage(item);
            return (
              <Link
                key={String(item.id)}
                href={`/t/${encodeURIComponent(item.slug)}`}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition hover:-translate-y-1 hover:border-violet-400/50"
              >
                <div className="aspect-[16/10] overflow-hidden bg-zinc-900">
                  {image ? (
                    // Supabase can provide arbitrary remote image hosts.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={image}
                      alt={title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-zinc-600">
                      Tidak ada preview
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-violet-400">
                    {item.category || item.app || item.platform || "Preset"}
                  </p>
                  <h2 className="text-lg font-semibold">{title}</h2>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        !loadError && (
          <div className="rounded-3xl border border-dashed border-white/10 py-16 text-center text-sm text-zinc-500">
            Belum ada preset yang tersedia.
          </div>
        )
      )}
    </main>
  );
}
