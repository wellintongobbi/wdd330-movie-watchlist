import WatchlistManager from "./WatchlistManager.mjs";
import MovieList from "./MovieList.mjs";
import { qs } from "./utils.mjs";

const watchlistManager = new WatchlistManager();
const watchlistGrid = qs("#watchlist-grid");

const movieList = new MovieList(watchlistGrid, watchlistManager, (movieId) => {
    console.log("Open details modal for saved movie ID:", movieId);
});

function renderWatchlist() {
    const savedMovies = watchlistManager.getAll();
    if (savedMovies.length === 0) {
        watchlistGrid.innerHTML = `
      <div class="empty-state">
        <p>Your watchlist is currently empty.</p>
        <a href="/index.html">← Browse films to add</a>
      </div>
    `;
        return;
    }
    movieList.renderList(savedMovies);
}

renderWatchlist();