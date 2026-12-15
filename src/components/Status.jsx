export function Loader() {
  return <div className="loader" role="status" aria-label="Loading" />;
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error" role="alert">
      <p>{message}</p>
      <button onClick={onRetry}>Try again</button>
    </div>
  );
}
