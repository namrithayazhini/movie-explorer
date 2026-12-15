import { useState } from "react";

export default function SearchBar({ initial, onSearch }) {
  const [text, setText] = useState(initial);

  function submit(e) {
    e.preventDefault();
    if (text.trim()) onSearch(text.trim());
  }

  return (
    <form className="search" onSubmit={submit}>
      <input value={text} onChange={(e) => setText(e.target.value)}
        placeholder="Search for a movie title" aria-label="Movie title" />
      <button type="submit">Search</button>
    </form>
  );
}
