import React from "react";
import { useState } from "react";


const BASE_URL = "http://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export default function MovieSearch() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null)

  async function handleSearch(e) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;


    setLoading(true);
    setError(null);

    try {

      const url = `${BASE_URL}?apikey=${API_KEY}&s=${trimmed}`;
      console.log(url)

      const response = await fetch(url);

      if (!response.ok) throw new Error("Network response was not ok");

      const data = await response.json();

      
      console.log( data);

      if (data.Response === "False") {
        setMovies([]);
        setError(data.Error || "No results found.");
      } else {
        setMovies(data.Search || []);
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  function MovieCard({ movie }) {
    const poster =
      movie.Poster && movie.Poster !== "N/A" ? movie.Poster : null;

    return (
      <div className="bg-figmaBg rounded-lg shadow-md overflow-hidden border border-white/30">
        {poster ? (
          <img
            src={poster}
            alt={movie.Title}
            className="w-full h-64 object-cover"
          />
        ) : (
          <div className="w-full h-64 flex items-center justify-center bg-gray-200 text-gray-600">
            No image
          </div>
        )}
        <div className="p-4">
          <h3 className="font-semibold text-white">{movie.Title}</h3>
          <p className="text-sm text-white/30">
            {movie.Year} • {movie.Type}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4 text-white">🎬 Movie Find </h1>

      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies... example The Big Bang Theory"
          className="flex-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          disabled={loading}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <div className="mb-4 text-red-600">{error}</div>}

      {!loading && movies.length === 0 && !error && (
        <div className="text-gray-600">
          Try searching for a movie to see results.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 bg-figmaBg">
        {movies.map((m) => (
          <MovieCard movie={m} key={m.imdbID} />
        ))}
      </div>
    </div>
  );
}
