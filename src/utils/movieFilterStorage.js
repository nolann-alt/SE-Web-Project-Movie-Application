export const DEFAULT_MOVIE_FILTERS = {
  minYear: "",
  maxYear: "",
  minDuration: "",
  maxDuration: "",
};

const STORAGE_KEY = "movie-filters";
const FILTER_KEYS = Object.keys(DEFAULT_MOVIE_FILTERS);

export function loadMovieFilters(storage = sessionStorage) {
  const savedFilters = storage.getItem(STORAGE_KEY);
  if (!savedFilters) return { ...DEFAULT_MOVIE_FILTERS };

  try {
    const parsedFilters = JSON.parse(savedFilters);
    return Object.fromEntries(
      FILTER_KEYS.map((key) => [
        key,
        typeof parsedFilters[key] === "string" ? parsedFilters[key] : "",
      ]),
    );
  } catch {
    return { ...DEFAULT_MOVIE_FILTERS };
  }
}

export function saveMovieFilters(filters, storage = sessionStorage) {
  storage.setItem(STORAGE_KEY, JSON.stringify(filters));
}
