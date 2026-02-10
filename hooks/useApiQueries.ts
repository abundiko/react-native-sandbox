import { useState } from 'react';

export function useApiQueries<T = { page: string }>(
  queries: T,
  onUpdate?: (query?: keyof T, value?: string) => void
) {
  const [urlQuery, setUrlQuery] = useState(queries);

  function updateQuery(query: keyof T | (keyof T)[], value: string | string[], replace = false) {
    if (typeof query === 'string') query = [query];
    if (!Array.isArray(query)) return;

    if (typeof value === 'string') value = [value];
    if (!Array.isArray(value)) return;

    if (query.length !== value.length) return;

    const obj = {} as any;
    for (let i = 0; i < query.length; i++) {
      obj[query[i]] = value[i];
    }

    setUrlQuery((prev) => ({ ...(replace ? queries : prev), ...obj }));
    onUpdate?.(query[0], value[0]);
  }

  function clearQueries() {
    setUrlQuery(queries);
    onUpdate?.();
  }

  return { urlQuery, updateQuery, clearQueries };
}
