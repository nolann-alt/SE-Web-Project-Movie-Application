export function movieMatchesFilters(movie, filters, runtimes) {
  const year = Number(movie.release_date?.slice(0, 4));
  const hasYearFilter = filters.minYear !== "" || filters.maxYear !== "";
  if (
    hasYearFilter &&
    (!year ||
      (filters.minYear !== "" && year < Number(filters.minYear)) ||
      (filters.maxYear !== "" && year > Number(filters.maxYear)))
  ) {
    return false;
  }

  const hasDurationFilter =
    filters.minDuration !== "" || filters.maxDuration !== "";
  if (hasDurationFilter) {
    const runtime = runtimes[String(movie.id)];
    if (
      !runtime ||
      (filters.minDuration !== "" &&
        runtime < Number(filters.minDuration)) ||
      (filters.maxDuration !== "" &&
        runtime > Number(filters.maxDuration))
    ) {
      return false;
    }
  }

  return true;
}

export function filterMovies(movies, filters, runtimes) {
  return movies.filter((movie) =>
    movieMatchesFilters(movie, filters, runtimes),
  );
}
