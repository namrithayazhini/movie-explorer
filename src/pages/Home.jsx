import { useSearchParams } from "react-router-dom";
import { searchMovies } from "../api/omdb";
import useAsync from "../hooks/useAsync";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import MovieCard from "../components/MovieCard";
import { Loader, ErrorMessage } from "../components/Status";

export default function Home() {
  // Search state lives in the URL, so the Back button keeps your results.
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "Avengers";
  const type = params.get("type") || "";
  const year = params.get("year") || "";
  const genre = params.get("genre") || "";
  const page = Number(params.get("page")) || 1;
  const apiYear = year.length === 4 ? year : "";

  const { data, loading, error, retry } = useAsync(
    () => searchMovies({ query, type, year: apiYear, page }),
    [query, type, apiYear, page]
  );

  function update(key, value) {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    if (key !== "page") next.delete("page");
    setParams(next, { replace: key === "year" });
  }

  const movies = data?.movies.filter((m) => !genre || m.Genre?.includes(genre)) || [];
  const pages = data ? Math.ceil(data.total / 10) : 0;

  return (
    <>
      <SearchBar key={query} initial={query} onSearch={(q) => update("q", q)} />
      <Filters type={type} year={year} genre={genre} onChange={update} />

      {loading && <Loader />}
      {error && <ErrorMessage message={error} onRetry={retry} />}
      {data && (
        <>
          {movies.length === 0 && <p>No {genre} titles on this page. Try the next page or another genre.</p>}
          <div className="grid">
            {movies.map((m) => <MovieCard key={m.imdbID} movie={m} />)}
          </div>
          <div className="pager">
            <button disabled={page <= 1} onClick={() => update("page", String(page - 1))}>Previous</button>
            <span>Page {page} of {pages}</span>
            <button disabled={page >= pages} onClick={() => update("page", String(page + 1))}>Next</button>
          </div>
        </>
      )}
    </>
  );
}
