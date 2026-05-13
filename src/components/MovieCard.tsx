"use client";

import type { OmdbSearchItem } from "@/lib/omdb";

type MovieCardProps = {
  movie: OmdbSearchItem;
  onSelect?: (movie: OmdbSearchItem) => void;
  compact?: boolean;
};

function posterFallback(title: string) {
  return title.slice(0, 1).toUpperCase();
}

export default function MovieCard({
  movie,
  onSelect,
  compact = false,
}: MovieCardProps) {
  const clickable = Boolean(onSelect);
  const handleSelect = onSelect;

  return (
    <article
      className={[
        "group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/70 shadow-[0_30px_70px_rgba(2,6,23,0.35)] backdrop-blur",
        clickable ? "transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40" : "",
      ].join(" ")}
    >
      <div className={compact ? "aspect-[4/5]" : "aspect-[2/3]"}>
        {movie.Poster && movie.Poster !== "N/A" ? (
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.2),_transparent_58%),linear-gradient(180deg,_#0f172a,_#020617)] text-5xl font-semibold text-cyan-200">
            {posterFallback(movie.Title)}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.24em] text-slate-400">
            <span>{movie.Year}</span>
            <span className="rounded-full border border-white/10 px-2 py-1 text-[0.65rem] text-cyan-200">
              {movie.Type}
            </span>
          </div>
          <h3 className="line-clamp-2 text-lg font-semibold text-slate-50">
            {movie.Title}
          </h3>
        </div>
        {clickable ? (
          <button
            type="button"
            onClick={() => handleSelect?.(movie)}
            className="mt-auto inline-flex items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:bg-cyan-300/20"
          >
            Ver detalle
          </button>
        ) : (
          <p className="mt-auto text-sm leading-6 text-slate-400">
            Resultado destacado cargado desde el servidor.
          </p>
        )}
      </div>
    </article>
  );
}
