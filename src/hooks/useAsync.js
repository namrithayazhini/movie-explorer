import { useEffect, useState } from "react";

// One reusable hook for data, loading and error state.
export default function useAsync(task, deps) {
  const [state, setState] = useState({ data: null, loading: true, error: "" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true; // ignore old responses that arrive late
    setState({ data: null, loading: true, error: "" });
    task()
      .then((data) => active && setState({ data, loading: false, error: "" }))
      .catch((e) => active && setState({ data: null, loading: false, error: e.message }));
    return () => { active = false; };
  }, [...deps, attempt]);

  return { ...state, retry: () => setAttempt((n) => n + 1) };
}
