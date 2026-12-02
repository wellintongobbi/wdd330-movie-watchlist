import { getLocalStorage, setLocalStorage, qs } from "./utils.mjs";

const STORAGE_KEY = "cinemood-watchlist";

export default class WatchlistManager {
    constructor() {
        this.items = getLocalStorage(STORAGE_KEY) || [];
        this.updateBadge();
    }

    getAll() {
        return this.items;
    }

    isInWatchlist(movieId) {
        return this.items.some((item) => item.id === Number(movieId));
    }

    toggleMovie(movie) {
        const exists = this.isInWatchlist(movie.id);
        if (exists) {
            this.items = this.items.filter((item) => item.id !== Number(movie.id));
        } else {
            this.items.push({
                id: movie.id,
                title: movie.title,
                poster_path: movie.poster_path,
                release_date: movie.release_date,
                vote_average: movie.vote_average,
                status: "to-watch",
                userRating: 0,
                userNote: "",
                addedAt: Date.now(),
            });
        }
        setLocalStorage(STORAGE_KEY, this.items);
        this.updateBadge();
        return !exists;
    }

    updateBadge() {
        const badge = qs("#watchlist-count");
        if (badge) badge.textContent = this.items.length;
    }
}