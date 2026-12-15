import { Link } from "react-router-dom";
import Poster from "./Poster";
import Rating from "./Rating";

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.imdbID}`} className="card">
      <Poster src={movie.Poster} title={movie.Title} />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
      <Rating value={movie.imdbRating} />
    </Link>
  );
}
