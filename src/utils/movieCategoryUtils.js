export function mergeUniqueMovies(pages) {
  const seenIds = new Set();
  return pages.flat().filter((movie) => {
    if (seenIds.has(movie.id)) return false;
    seenIds.add(movie.id);
    return true;
  });
}

export function getCategoriesWithStableMovieOwnership(
  categories,
  categoryOrder,
  shouldIncludeMovie,
) {
  const usedMovieIds = new Set();
  const categoriesById = new Map();

  for (const category of categories) {
    const movies = [];

    for (const movie of category.movies) {
      if (usedMovieIds.has(movie.id) || !shouldIncludeMovie(movie)) continue;
      usedMovieIds.add(movie.id);
      movies.push(movie);
      if (movies.length === 20) break;
    }

    if (movies.length > 0) {
      categoriesById.set(category.id, { ...category, movies });
    }
  }

  return categoryOrder
    .map((categoryId) => categoriesById.get(categoryId))
    .filter(Boolean);
}

export function selectAvailableReplacementMovies(pages, category, categories) {
  const usedByOtherCategories = new Set(
    categories
      .filter((item) => item.id !== category.id)
      .flatMap((item) => item.movies.map((movie) => movie.id)),
  );
  const currentMovieIds = new Set(category.movies.map((movie) => movie.id));

  return pages
    .flat()
    .filter((movie, index, movies) =>
      !usedByOtherCategories.has(movie.id) &&
      !currentMovieIds.has(movie.id) &&
      movies.findIndex((item) => item.id === movie.id) === index,
    );
}
