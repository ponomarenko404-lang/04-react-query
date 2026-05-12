import axios from "axios";
import type { Movie } from "../types/movie";

interface MoviesHttpResponse {
  results: Movie[];
  total_pages: number;
}

async function fetchMovies(
  query: string,
  page: number,
): Promise<MoviesHttpResponse> {
  const key = import.meta.env.VITE_TMDB_TOKEN;

  const res = await axios.get<MoviesHttpResponse>(
    "https://api.themoviedb.org/3/search/movie",
    {
      params: {
        query: query,
        page,
      },
      headers: {
        Authorization: `Bearer ${key}`,
      },
    },
  );
  return res.data;
}

export default fetchMovies;
