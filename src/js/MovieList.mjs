const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
const FALLBACK_POSTER =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="750" viewBox="0 0 500 750">
      <rect width="500" height="750" fill="#1e293b"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="24">No Poster Available</text>
    </svg>`
    );

export default class MovieList {
    constructor(listElement, watchlistManager, onSelectMovie) {
        this.listElement = listElement;
        this.watchlistManager = watchlistManager;
        this.onSelectMovie = onSelectMovie;
    }

    renderList(movies) {
        this.listElement.innerHTML = "";
        if (!movies || movies.length === 0) {
            this.listElement.innerHTML = `<p class="empty-msg">No movies found. Try another title or mood.</p>`;
            return;
        }

        movies.forEach((movie) => {
            const card = this.createMovieCard(movie);
            this.listElement.appendChild(card);
        });
    }

    createMovieCard(movie) {
        const article = document.createElement("article");
        article.className = "movie-card";

        const posterUrl = movie.poster_path
            ? `${IMAGE_BASE}${movie.poster_path}`
            : FALLBACK_POSTER;
        const year = movie.release_date ? movie.release_date.slice(0, 4) : "N/A";
        const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "NR";
        const isSaved = this.watchlistManager.isInWatchlist(movie.id);

        article.innerHTML = `
      <div class="poster-wrapper">
        <img class="movie-poster" src="${posterUrl}" alt="${movie.title} poster" loading="lazy" />
        <button type="button" class="btn-watchlist ${isSaved ? "saved" : ""}">
          ${isSaved ? "✓ Watchlisted" : "+ Watchlist"}
        </button>
      </div>
      <div class="movie-info">
        <h3 class="movie-title" title="${movie.title}">${movie.title}</h3>
        <div class="movie-meta">
          <span>${year}</span>
          <span class="rating-pill">★ ${rating}</span>
        </div>
      </div>
    `;

        const openDetails = () => this.onSelectMovie(movie.id);
        article.querySelector(".movie-poster").addEventListener("click", openDetails);
        article.querySelector(".movie-title").addEventListener("click", openDetails);

        const watchBtn = article.querySelector(".btn-watchlist");
        watchBtn.addEventListener("click", () => {
            const added = this.watchlistManager.toggleMovie(movie);
            watchBtn.classList.toggle("saved", added);
            watchBtn.textContent = added ? "✓ In Watchlist" : "+ Watchlist";
        });

        return article;
    }
}