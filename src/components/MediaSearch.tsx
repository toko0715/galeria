"use client";

import { useEffect, useState } from "react";
import MovieCard from "@/components/MovieCard";
import MovieModal from "@/components/MovieModal";
import type { OmdbDetail, OmdbMediaType, OmdbSearchItem } from "@/lib/omdb";

type SearchStatus = "idle" | "loading" | "success" | "error";

const mediaTypes: Array<{ value: OmdbMediaType | "all"; label: string }> = [
  { value: "all", label: "Todo" },
  { value: "movie", label: "Películas" },
  { value: "series", label: "Series" },
  { value: "episode", label: "Episodios" },
];

export default function MediaSearch() {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");
  const [type, setType] = useState<OmdbMediaType | "all">("all");
  const [results, setResults] = useState<OmdbSearchItem[]>([]);
  const [status, setStatus] = useState<SearchStatus>("idle");
  const [searchError, setSearchError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<OmdbDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  function handleQueryChange(value: string) {
    setQuery(value);

    if (!value.trim()) {
      setResults([]);
      setStatus("idle");
      setSearchError(null);
    }
  }

  useEffect(() => {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        setStatus("loading");
        setSearchError(null);

        const params = new URLSearchParams({ query: trimmedQuery });

        if (year.trim()) {
          params.set("year", year.trim());
        }

        if (type !== "all") {
          params.set("type", type);
        }

        const response = await fetch(`/api/omdb/search?${params.toString()}`, {
          signal: controller.signal,
        });
        const data = (await response.json()) as {
          results?: OmdbSearchItem[];
          error?: string;
        };

        if (!response.ok) {
          throw new Error(data.error ?? "No se pudo completar la búsqueda.");
        }

        setResults(data.results ?? []);
        setStatus("success");
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        setResults([]);
        setSearchError(
          error instanceof Error ? error.message : "No se pudo completar la búsqueda.",
        );
        setStatus("error");
      }
    }, 350);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query, type, year]);

  useEffect(() => {
    if (!selectedId || !modalOpen) {
      return;
    }

    const movieId = selectedId;
    const controller = new AbortController();

    async function loadDetails() {
      try {
        setDetailLoading(true);
        setDetailError(null);
        setSelectedMovie(null);

        const response = await fetch(
          `/api/omdb/detail?id=${encodeURIComponent(movieId)}`,
          { signal: controller.signal },
        );
        const data = (await response.json()) as {
          result?: OmdbDetail;
          error?: string;
        };

        if (!response.ok) {
          throw new Error(data.error ?? "No se pudo cargar el detalle.");
        }

        setSelectedMovie(data.result ?? null);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        setDetailError(
          error instanceof Error ? error.message : "No se pudo cargar el detalle.",
        );
      } finally {
        setDetailLoading(false);
      }
    }

    void loadDetails();

    return () => controller.abort();
  }, [modalOpen, selectedId]);

  function openDetail(movie: OmdbSearchItem) {
    setSelectedId(movie.imdbID);
    setModalOpen(true);
  }

  return (
    <section className="mt-10 rounded-[2rem] border border-white/10 bg-slate-950/70 p-5 shadow-[0_40px_80px_rgba(2,6,23,0.3)] backdrop-blur md:p-8">
      <div className="flex flex-col gap-3 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-cyan-200/80">
            Búsqueda CSR
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-50">
            Encuentra películas y series en tiempo real
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            La consulta usa `useState` y `useEffect` para actualizar resultados sin
            recargar la página. Puedes afinar por año y tipo.
          </p>
        </div>

        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-300/10 px-4 py-3 text-sm text-cyan-100">
          API proxy local en `/api/omdb`
        </div>
      </div>

      <div className="mt-6 grid gap-3 lg:grid-cols-[minmax(0,1fr)_150px_160px]">
        <label className="flex flex-col gap-2">
          <span className="text-sm text-slate-300">Título o palabra clave</span>
          <input
            value={query}
            onChange={(event) => handleQueryChange(event.target.value)}
            placeholder="Ej. suits, marvel, batman..."
            className="rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-50 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm text-slate-300">Año</span>
          <input
            value={year}
            onChange={(event) => setYear(event.target.value)}
            placeholder="2012"
            inputMode="numeric"
            className="rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-50 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm text-slate-300">Tipo</span>
          <select
            value={type}
            onChange={(event) => setType(event.target.value as OmdbMediaType | "all")}
            className="rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-50 outline-none transition focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
          >
            {mediaTypes.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 text-sm text-slate-400">
        <p>
          {status === "loading"
            ? "Buscando coincidencias..."
            : searchError
              ? "Ocurrió un problema en la búsqueda."
              : query.trim()
                ? `${results.length} resultado(s) encontrados`
                : "Escribe para empezar la búsqueda"}
        </p>
        <p>Modal de detalle disponible al tocar una tarjeta.</p>
      </div>

      {searchError ? (
        <div className="mt-4 rounded-[1.5rem] border border-rose-400/20 bg-rose-500/10 p-4 text-rose-100">
          {searchError}
        </div>
      ) : null}

      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {status === "loading" && !results.length
          ? Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5"
              >
                <div className="aspect-[2/3] animate-pulse bg-white/10" />
                <div className="space-y-3 p-4">
                  <div className="h-4 w-1/2 animate-pulse rounded-full bg-white/10" />
                  <div className="h-6 w-4/5 animate-pulse rounded-full bg-white/10" />
                  <div className="h-10 w-full animate-pulse rounded-full bg-white/10" />
                </div>
              </div>
            ))
          : results.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} onSelect={openDetail} compact />
            ))}
      </div>

      {!query.trim() ? (
        <div className="mt-6 rounded-[1.5rem] border border-dashed border-white/20 bg-white/5 p-5 text-sm leading-6 text-slate-400">
          La búsqueda en vivo usa el endpoint general de OMDb. Si agregas un año,
          se refina con `y=` y el tipo se envía con `type=`.
        </div>
      ) : null}

      <MovieModal
        open={modalOpen}
        loading={detailLoading}
        error={detailError}
        movie={selectedMovie}
        onClose={() => {
          setModalOpen(false);
          setSelectedId(null);
          setSelectedMovie(null);
          setDetailError(null);
        }}
      />
    </section>
  );
}
