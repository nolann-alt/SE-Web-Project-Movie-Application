import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_MOVIE_FILTERS,
  loadMovieFilters,
  saveMovieFilters,
} from "./movieFilterStorage.js";

function createStorage(savedValue = null) {
  let value = savedValue;
  return {
    getItem: () => value,
    setItem: (_key, nextValue) => {
      value = nextValue;
    },
  };
}

test("restores filter values saved for the browser session", () => {
  const storage = createStorage();
  const filters = {
    ...DEFAULT_MOVIE_FILTERS,
    minYear: "2000",
    maxDuration: "120",
  };

  saveMovieFilters(filters, storage);

  assert.deepEqual(loadMovieFilters(storage), filters);
});

test("uses empty filters when saved data is malformed", () => {
  assert.deepEqual(loadMovieFilters(createStorage("{invalid")), DEFAULT_MOVIE_FILTERS);
});

test("ignores saved values that are not strings", () => {
  const storage = createStorage(
    JSON.stringify({ minYear: 2000, maxYear: "2020" }),
  );

  assert.deepEqual(loadMovieFilters(storage), {
    ...DEFAULT_MOVIE_FILTERS,
    maxYear: "2020",
  });
});
