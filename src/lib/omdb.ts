export type OmdbMediaType = "movie" | "series" | "episode";

export type OmdbSearchItem = {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
};

export type OmdbSearchResponse = {
  Search?: OmdbSearchItem[];
  totalResults?: string;
  Response: "True" | "False";
  Error?: string;
};

export type OmdbDetail = {
  Title: string;
  Year: string;
  Rated?: string;
  Released?: string;
  Runtime?: string;
  Genre?: string;
  Director?: string;
  Writer?: string;
  Actors?: string;
  Plot?: string;
  Language?: string;
  Country?: string;
  Awards?: string;
  Poster?: string;
  Ratings?: Array<{ Source: string; Value: string }>;
  Metascore?: string;
  imdbRating?: string;
  imdbVotes?: string;
  imdbID: string;
  Type?: string;
  DVD?: string;
  BoxOffice?: string;
  Production?: string;
  Website?: string;
  Response: "True" | "False";
  Error?: string;
};

const OMDB_BASE_URL = "https://www.omdbapi.com/";
const OMDB_API_KEY = process.env.OMDB_API_KEY ?? "f1def80d";

function buildUrl(params: Record<string, string | undefined>) {
  const url = new URL(OMDB_BASE_URL);
  url.searchParams.set("apikey", OMDB_API_KEY);

  for (const [key, value] of Object.entries(params)) {
    if (value) {
      url.searchParams.set(key, value);
    }
  }

  return url;
}

async function fetchOmdb<T>(params: Record<string, string | undefined>) {
  const response = await fetch(buildUrl(params), {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("No se pudo consultar OMDb.");
  }

  return (await response.json()) as T;
}

export async function getPopularTitles() {
  const queries = ["marvel", "star wars", "batman"];
  const responses = await Promise.all(
    queries.map((query) =>
      fetchOmdb<OmdbSearchResponse>({ s: query, type: "movie" }),
    ),
  );

  const items = responses
    .flatMap((response) => response.Search ?? [])
    .filter(
      (movie, index, array) =>
        index === array.findIndex((candidate) => candidate.imdbID === movie.imdbID),
    );

  return items.slice(0, 12);
}

export async function searchTitles(query: string, year?: string, type?: string) {
  if (!query.trim()) {
    return [];
  }

  const response = await fetchOmdb<OmdbSearchResponse>({
    s: query.trim(),
    y: year?.trim() || undefined,
    type: type === "all" ? undefined : type,
  });

  return response.Search ?? [];
}

export async function getTitleById(imdbId: string) {
  const response = await fetchOmdb<OmdbDetail>({
    i: imdbId,
    plot: "full",
  });

  return response;
}
