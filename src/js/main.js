import ExternalServices from "./ExternalServices.mjs";
import MovieList from "./MovieList.mjs";
import WatchlistManager from "./WatchlistManager.mjs";
import { qs, alertMessage, MOOD_GENRES } from "./utils.mjs";

const services = new ExternalServices();
const watchlistManager = new WatchlistManager();
const movieGrid = qs("#movie-grid");
const sectionTitle = qs("#section-title");

const movieList = new MovieList(movieGrid, watchlistManager, (movieId) => {
  console.log("Open details modal for movie ID:", movieId);
});

async function loadTrending() {
  try {
    sectionTitle.textContent = "Trending This Week";
    const movies = await services.getTrendingMovies();
    movieList.renderList(movies);
  } catch (err) {
    alertMessage(`Could not load trending movies: ${err.message}`);
  }
}

qs("#search-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const query = qs("#search-input").value.trim();
  if (!query) return;

  try {
    sectionTitle.textContent = `Search Results for "${query}"`;
    const movies = await services.searchMovies(query);
    movieList.renderList(movies);
  } catch (err) {
    alertMessage(`Search failed: ${err.message}`);
  }
});

qs("#mood-filters").addEventListener("click", async (e) => {
  const btn = e.target.closest(".mood-btn");
  if (!btn) return;

  document.querySelectorAll(".mood-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  const moodKey = btn.dataset.mood;
  if (moodKey === "trending") {
    loadTrending();
    return;
  }

  const mood = MOOD_GENRES[moodKey];
  if (!mood) return;

  try {
    sectionTitle.textContent = `${mood.label} Movies`;
    const movies = await services.discoverByMood(mood.genres);
    movieList.renderList(movies);
  } catch (err) {
    alertMessage(`Could not filter by mood: ${err.message}`);
  }
});

loadTrending();