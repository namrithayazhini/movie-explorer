const KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE = "https://www.omdbapi.com/";
const cache = new Map(); // saves API calls (free key has a daily limit)

async function request(params) {
  if (!KEY) throw new Error("API key missing. Add VITE_OMDB_API_KEY to your .env file.");
  const url = `${BASE}?${new URLSearchParams({ apikey: KEY, ...params })}`;
  if (cache.has(url)) return cache.get(url);

  const res = await fetch(url);
  const data = await res.json().catch(() => null);
  // OMDb reports problems as { Response: "False", Error: "..." }
  if (!data || data.Response === "False") {
    throw new Error(data?.Error || `Request failed (${res.status})`);
  }
  cache.set(url, data);
  return data;
}

export const getMovie = (id) => request({ i: id, plot: "full" });

export async function searchMovies({ query, type, year, page }) {
  const params = { s: query, page };
  if (type) params.type = type;
  if (year) params.y = year;
  const data = await request(params);

  // Search results have no genre or rating, so load details for each one.
  const movies = await Promise.all(
    data.Search.map((m) => getMovie(m.imdbID).catch(() => m))
  );
  return { movies, total: Number(data.totalResults) };
}
