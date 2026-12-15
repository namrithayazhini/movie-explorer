export default function Rating({ value }) {
  const known = value && value !== "N/A";
  return <span className="rating">{known ? `★ ${value}/10` : "Not rated"}</span>;
}
