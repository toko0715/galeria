import MediaSearch from "@/components/MediaSearch";
import MovieCard from "@/components/MovieCard";
import { getPopularTitles } from "@/lib/omdb";

export const dynamic = "force-dynamic";

const fallbackPopular = [
  {
    Title: "Marvel",
    Year: "N/A",
    imdbID: "tt0000001",
    Type: "movie",
    Poster: "N/A",
  },
  {
    Title: "Star Wars",
    Year: "N/A",
    imdbID: "tt0000002",
    Type: "movie",
    Poster: "N/A",
  },
  {
    Title: "Batman",
    Year: "N/A",
    imdbID: "tt0000003",
    Type: "movie",
    Poster: "N/A",
  },
];

export default async function Home() {
  const popularMovies = (await getPopularTitles().catch(() => fallbackPopular)).slice(
    0,
    12,
  );

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-[linear-gradient(135deg,rgba(15,23,42,0.96),rgba(2,6,23,0.88))] px-6 py-10 shadow-[0_40px_120px_rgba(2,6,23,0.55)] sm:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/80">
              Actividad integradora
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
              Galería de Películas y Series
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              La portada se renderiza en el servidor para mostrar contenido listo
              desde la primera carga. La búsqueda y el detalle viven en el cliente
              para responder sin recargar la página.
            </p>
          </div>

          <div className="grid gap-3 text-sm text-slate-300 sm:grid-cols-2 lg:max-w-md">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                SSR
              </p>
              <p className="mt-2 leading-6">
                Carga de “populares” desde el servidor para entregar HTML con datos
                listos y mejor percepción inicial.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                CSR
              </p>
              <p className="mt-2 leading-6">
                Búsqueda en vivo y modal con `useState` y `useEffect` para
                interacción inmediata.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-slate-400">
              Renderizado del servidor
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-50">
              Populares del momento
            </h2>
          </div>
          <p className="hidden max-w-xl text-right text-sm leading-6 text-slate-400 md:block">
            OMDb no ofrece un ranking de popularidad nativo, así que este bloque usa
            búsquedas curadas como aproximación para la demostración SSR.
          </p>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {popularMovies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} compact />
          ))}
        </div>
      </section>

      <MediaSearch />

      <section className="mt-10 grid gap-4 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.32em] text-cyan-200/80">
            Justificación
          </p>
          <h2 className="mt-2 text-xl font-semibold text-slate-50">
            Por qué SSR y por qué CSR
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Usé SSR en la portada porque conviene entregar una lista inicial ya
            renderizada con contenido de OMDb, lo que mejora la primera impresión y
            deja la página útil desde la carga inicial.
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.32em] text-cyan-200/80">
            Interacción
          </p>
          <h2 className="mt-2 text-xl font-semibold text-slate-50">
            Búsqueda y detalle en cliente
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Usé CSR en la búsqueda porque requiere escritura interactiva, cambios
            en tiempo real y modal sin recargar. El detalle se pide al abrir la
            tarjeta, reduciendo tráfico innecesario.
          </p>
        </div>
      </section>
    </main>
  );
}
