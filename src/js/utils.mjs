export function qs(selector, parent = document) {
    return parent.querySelector(selector);
}

export function getLocalStorage(key) {
    return JSON.parse(localStorage.getItem(key));
}

export function setLocalStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

export function alertMessage(message, scroll = true) {
    const existing = document.querySelectorAll(".alert");
    existing.forEach((el) => el.remove());

    const alert = document.createElement("div");
    alert.classList.add("alert");
    alert.innerHTML = `<p>${message}</p><span aria-label="Close alert">X</span>`;

    alert.addEventListener("click", function (e) {
        if (e.target.tagName === "SPAN") {
            alert.remove();
        }
    });

    const main = qs("main");
    if (main) main.prepend(alert);
    if (scroll) window.scrollTo({ top: 0, behavior: "smooth" });
}

export const MOOD_GENRES = {
    adrenaline: { label: "Adrenaline Rush", genres: "28,12" }, // Action, Adventure
    feelgood: { label: "Feel-Good & Laughs", genres: "35,10751" }, // Comedy, Family
    mindbending: { label: "Mind-Bending", genres: "878,9648" }, // Sci-Fi, Mystery
    thriller: { label: "Edge of Your Seat", genres: "53,80" }, // Thriller, Crime
    cozy: { label: "Cozy & Drama", genres: "18,10749" }, // Drama, Romance
};