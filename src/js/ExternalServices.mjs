const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const OMDB_BASE_URL = "https://www.omdbapi.com";
const TMDB_KEY = import.meta.env.VITE_TMDB_API_KEY;
const OMDB_KEY = import.meta.env.VITE_OMDB_API_KEY;

async function convertToJson(res) {
    const data = await res.json();
    if (res.ok && data.Response !== "False") {
        return data;
    } else {
        throw new Error(data.status_message || data.Error || "API request failed");
    }
}

export default class ExternalServices {
    async getTrendingMovies() {
        const url = `${TMDB_BASE_URL}/trending/movie/week?api_key=${TMDB_KEY}&language=en-US`;
        const res = await fetch(url);
        const data = await convertToJson(res);
        return data.results;
    }

    async searchMovies(query) {
        const url = `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_KEY}&query=${encodeURIComponent(query)}&language=en-US&include_adult=false`;
        const res = await fetch(url);
        const data = await convertToJson(res);
        return data.results;
    }

    async discoverByMood(genreIds) {
        const url = `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_KEY}&with_genres=${genreIds}&sort_by=popularity.desc&vote_count.gte=100&language=en-US`;
        const res = await fetch(url);
        const data = await convertToJson(res);
        return data.results;
    }

    async getMovieDetails(movieId) {
        const url = `${TMDB_BASE_URL}/movie/${movieId}?api_key=${TMDB_KEY}&append_to_response=credits,videos&language=en-US`;
        const res = await fetch(url);
        return await convertToJson(res);
    }

    async getOmdbRatings(imdbId) {
        if (!imdbId) return null;
        try {
            const url = `${OMDB_BASE_URL}/?i=${imdbId}&apikey=${OMDB_KEY}`;
            const res = await fetch(url);
            return await convertToJson(res);
        } catch {
            return null;
        }
    }
}