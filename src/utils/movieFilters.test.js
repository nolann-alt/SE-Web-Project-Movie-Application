import assert from "node:assert/strict";
import test from "node:test";
import { filterMovies } from "./movieFilters.js";

const filters = {
  minYear: "",
  maxYear: "",
  minDuration: "",
  maxDuration: "",
};

test("filters release years inclusively and excludes missing years", () => {
  const movies = [
    { id: 1, release_date: "1999-12-31" },
    { id: 2, release_date: "2000-01-01" },
    { id: 3, release_date: "" },
  ];

  assert.deepEqual(
    filterMovies(movies, { ...filters, minYear: "2000", maxYear: "2000" }, {}),
    [movies[1]],
  );
});

test("filters runtimes inclusively and excludes movies without runtime data", () => {
  const movies = [{ id: 1 }, { id: 2 }, { id: 3 }];

  assert.deepEqual(
    filterMovies(
      movies,
      { ...filters, minDuration: "90", maxDuration: "120" },
      { 1: 89, 2: 90, 3: 120 },
    ),
    [movies[1], movies[2]],
  );
});

test("leaves results unchanged when no filter bounds are set", () => {
  const movies = [{ id: 1 }, { id: 2, release_date: "2020-01-01" }];

  assert.deepEqual(filterMovies(movies, filters, {}), movies);
});
