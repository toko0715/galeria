"use client";

import type { OmdbDetail } from "@/lib/omdb";

type MovieModalProps = {
  open: boolean;
  loading: boolean;
  error: string | null;
  movie: OmdbDetail | null;
  onClose: () => void;
};

function InfoChip({ label, value }: { label: string; value?: string | null }) {
  if (!value) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
      <p className="text-[0.62rem] uppercase tracking-[0.28em] text-slate-400">
        {label}
      </p>
      <p className="mt-1 text-sm text-slate-100">{value}</p>
    </div>
  );
}

export default function MovieModal({
  open,
  loading,
  error,
  movie,
  onClose,
}: MovieModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 py-6 backdrop-blur-md">
      <div className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 shadow-[0_40px_120px_rgba(2,6,23,0.65)]">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-400 to-fuchsia-400" />
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Detalle
            </p>
            <h2 className="text-lg font-semibold text-slate-50">
              Información completa
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/5"
          >
            Cerrar
          </button>
        </div>

        <div className="max-h-[calc(90vh-5rem)] overflow-y-auto p-6">
          {loading ? (
            <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
              <div className="aspect-[2/3] animate-pulse rounded-[1.5rem] bg-white/10" />
              <div className="space-y-4">
                <div className="h-8 w-2/3 animate-pulse rounded-full bg-white/10" />
                <div className="h-4 w-full animate-pulse rounded-full bg-white/10" />
                <div className="h-4 w-11/12 animate-pulse rounded-full bg-white/10" />
                <div className="h-4 w-9/12 animate-pulse rounded-full bg-white/10" />
              </div>
            </div>
          ) : error ? (
            <div className="rounded-[1.5rem] border border-rose-400/20 bg-rose-500/10 p-6 text-rose-100">
              {error}
            </div>
          ) : movie ? (
            <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
              <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5">
                {movie.Poster && movie.Poster !== "N/A" ? (
                  <img
                    src={movie.Poster}
                    alt={movie.Title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[2/3] items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950 text-7xl font-semibold text-cyan-200">
                    {movie.Title.slice(0, 1).toUpperCase()}
                  </div>
                )}
              </div>

              <div className="space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.24em] text-slate-400">
                    <span>{movie.Year}</span>
                    <span>{movie.Type}</span>
                    {movie.Rated ? <span>{movie.Rated}</span> : null}
                  </div>
                  <h3 className="text-3xl font-semibold text-slate-50">
                    {movie.Title}
                  </h3>
                  <p className="text-base leading-7 text-slate-300">
                    {movie.Plot ?? "Sin sinopsis disponible."}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <InfoChip label="Director" value={movie.Director} />
                  <InfoChip label="Actores" value={movie.Actors} />
                  <InfoChip label="Género" value={movie.Genre} />
                  <InfoChip label="Duración" value={movie.Runtime} />
                  <InfoChip label="Idioma" value={movie.Language} />
                  <InfoChip label="IMDb" value={movie.imdbRating} />
                </div>

                <div className="grid gap-3 rounded-[1.5rem] border border-white/10 bg-white/5 p-4 sm:grid-cols-3">
                  <InfoChip label="Estreno" value={movie.Released} />
                  <InfoChip label="País" value={movie.Country} />
                  <InfoChip label="Premios" value={movie.Awards} />
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 text-slate-300">
              Selecciona una película o serie para ver su detalle.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
