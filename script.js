import {
  saveAge,
  loadAge,
  loadFavorites,
  saveFavorites,
  loadBookings,
  saveBookings,
} from "./savesAPI.js";

const ageInput = document.getElementById("ageInput");
const checkBtn = document.getElementById("checkBtn");
const favoritesList = document.getElementById("favoritesList");
const bookingModal = document.getElementById("bookingModal");
const bookNowButton = document.querySelector("#tickets .btn");
const bookNowBtn = document.getElementById("bookNowBtn");

let favorites = loadFavorites();

const savedAge = loadAge();
if (savedAge) ageInput.value = savedAge;

checkBtn.addEventListener("click", () => {
  const age = Number(ageInput.value);
  if (!age || age < 0) {
    alert("Please enter a valid age!");
    return;
  }
  saveAge(age);
  const movies = document.querySelectorAll(".movie");
  movies.forEach((movie) => {
    const minAge = Number(movie.dataset.minage);
    const message = movie.querySelector(".ageMessage");
    if (age < minAge)
      message.textContent = "(NO) You are not allowed to watch this movie.";
    else if (age >= minAge && minAge < 18 && age < 18)
      message.textContent = "(Maybe) You can watch this movie with a parent.";
    else message.textContent = "(Yes) You can watch this movie.";
  });
});

function updateFavoriteButtons() {
  document.querySelectorAll(".movie").forEach((figure) => {
    const movieId = figure.dataset.id;
    const btn = figure.querySelector(".favBtn");
    btn.textContent = favorites.includes(movieId) ? "💖" : "🤍";
  });
  renderFavorites();
}

function renderFavorites() {
  favoritesList.innerHTML = "";
  favorites.forEach((movieId) => {
    const movie = Array.from(document.querySelectorAll(".movie")).find(
      (f) => f.dataset.id === movieId
    );
    if (movie) {
      const clone = movie.cloneNode(true);
      clone.querySelector(".favBtn").addEventListener("click", () => {
        favorites = favorites.filter((id) => id !== movieId);
        saveFavorites(favorites);
        updateFavoriteButtons();
      });
      favoritesList.appendChild(clone);
    }
  });
}

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("favBtn")) {
    const figure = e.target.closest(".movie");
    const movieId = figure.dataset.id;
    if (favorites.includes(movieId))
      favorites = favorites.filter((id) => id !== movieId);
    else favorites.push(movieId);
    saveFavorites(favorites);
    updateFavoriteButtons();
  }
});

bookNowButton.addEventListener("click", () => {
  bookingModal.classList.remove("hidden");
});

bookingModal.addEventListener("click", (e) => {
  if (e.target === bookingModal) bookingModal.classList.add("hidden");
});

bookNowBtn.addEventListener("click", () => {
  const category = document.getElementById("category").value;
  const timing = document.getElementById("timing").value;
  const seat = document.getElementById("seat").value;
  const name = document.getElementById("nameInput").value.trim();
  const date = document.getElementById("dateInput").value;
  const seatType = document.getElementById("seatType").value;
  if (!category || !timing || !name || !date || !seatType) {
    alert("Fill all fields");
    return;
  }
  const bookings = loadBookings();
  bookings.push({
    id: Date.now().toString(),
    category,
    timing,
    seat,
    name,
    date,
    seatType,
  });
  saveBookings(bookings);
  bookingModal.classList.add("hidden");
  alert("Booking Successful!");
});

updateFavoriteButtons();
