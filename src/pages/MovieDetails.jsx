import { useParams, useNavigate, useLocation } from "react-router-dom";
import { getMovie } from "../api/omdb";
import useAsync from "../hooks/useAsync";
import Poster from "../components/Poster";
import Rating from "../components/Rating";
import { Loader, ErrorMessage } from "../components/Status";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { data: m, loading, error, retry } = useAsync(() => getMovie(id), [id]);
  // If the page was opened directly, there is no history to go back to.
  const goBack = () => (location.key === "default" ? navigate("/") : navigate(-1));

  return (
    <>
      <button onClick={goBack}>Back to results</button>
      {loading && <Loader />}
      {error && <ErrorMessage message={error} onRetry={retry} />}
      {m && (
        <article className="details">
          <Poster src={m.Poster} title={m.Title} />
          <div>
            <h1>{m.Title}</h1>
            <p>{m.Year}, {m.Runtime}, {m.Genre}</p>
            <Rating value={m.imdbRating} />
            <ul>
              {m.Ratings?.map((r) => <li key={r.Source}>{r.Source}: {r.Value}</li>)}
            </ul>
            <p>{m.Plot}</p>
            <p><b>Director:</b> {m.Director}</p>
            <p><b>Actors:</b> {m.Actors}</p>
            <p><b>Language:</b> {m.Language}</p>
          </div>
        </article>
      )}
    </>
  );
}
