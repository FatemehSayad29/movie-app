const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export const fetchDiscoverMovies = async (page = 1) => {
  const url = `${API_BASE_URL}/discover/movie`;
  const response = await axios.get(url, {
    params: {
      include_adult: false,
      include_video: false,
      language: "en-US",
      page: page,
      sort_by: "popularity.desc",
    },
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      accept: "application/json",
    },
  });

  return response.data.results;
};
