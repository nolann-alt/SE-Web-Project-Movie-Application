import assert from "node:assert/strict";
import test from "node:test";
import {
  getCategoriesWithStableMovieOwnership,
  mergeUniqueMovies,
  selectAvailableReplacementMovies,
} from "./movieCategoryUtils.js";

test("merges movie pages without duplicates while preserving first occurrence order", () => {
  const first = { id: 1, title: "First" };
  const second = { id: 2, title: "Second" };
  const duplicate = { id: 1, title: "Duplicate" };

  assert.deepEqual(mergeUniqueMovies([[first, second], [duplicate]]), [
    first,
    second,
  ]);
});

test("selects only replacement movies not present in other or current categories", () => {
  const replacement = { id: 3 };
  const pages = [[{ id: 1 }, replacement], [{ id: 2 }, replacement]];
  const categories = [
    { id: "popular", movies: [{ id: 1 }] },
    { id: "trending", movies: [{ id: 2 }] },
  ];

  assert.deepEqual(
    selectAvailableReplacementMovies(
      pages,
      categories[0],
      categories,
    ),
    [replacement],
  );
});

test("category display order does not change movie ownership", () => {
  const categories = [
    { id: "popular", movies: [{ id: 1 }, { id: 2 }] },
    { id: "trending", movies: [{ id: 2 }, { id: 3 }] },
  ];
  const includeAllMovies = () => true;

  const originalOrder = getCategoriesWithStableMovieOwnership(
    categories,
    ["popular", "trending"],
    includeAllMovies,
  );
  const movedOrder = getCategoriesWithStableMovieOwnership(
    categories,
    ["trending", "popular"],
    includeAllMovies,
  );

  assert.deepEqual(
    Object.fromEntries(
      originalOrder.map((category) => [
        category.id,
        category.movies.map((movie) => movie.id),
      ]),
    ),
    {
      popular: [1, 2],
      trending: [3],
    },
  );
  assert.deepEqual(
    Object.fromEntries(
      movedOrder.map((category) => [
        category.id,
        category.movies.map((movie) => movie.id),
      ]),
    ),
    {
      popular: [1, 2],
      trending: [3],
    },
  );
  assert.deepEqual(
    movedOrder.map((category) => category.id),
    ["trending", "popular"],
  );
});
