const TYPES = [["", "All types"], ["movie", "Movies"], ["series", "Series"]];
const GENRES = ["", "Action", "Adventure", "Animation", "Comedy", "Crime",
  "Drama", "Fantasy", "Horror", "Romance", "Sci-Fi", "Thriller"];

export default function Filters({ type, year, genre, onChange }) {
  return (
    <div className="filters">
      <select aria-label="Type" value={type} onChange={(e) => onChange("type", e.target.value)}>
        {TYPES.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
      </select>
      <select aria-label="Genre" value={genre} onChange={(e) => onChange("genre", e.target.value)}>
        {GENRES.map((g) => <option key={g} value={g}>{g || "All genres"}</option>)}
      </select>
      <input type="number" aria-label="Release year" placeholder="Year" value={year}
        onChange={(e) => onChange("year", e.target.value)} />
    </div>
  );
}
