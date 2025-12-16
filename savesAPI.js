const FAVORITES_KEY = "kinoFavorites";
const AGE_KEY = "userAge";
const BOOKINGS_KEY = "kinoBookings";

export function saveAge(age) {
  localStorage.setItem(AGE_KEY, age);
}

export function loadAge() {
  return localStorage.getItem(AGE_KEY);
}

export function loadFavorites() {
  return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
}

export function saveFavorites(favorites) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export function loadBookings() {
  return JSON.parse(localStorage.getItem(BOOKINGS_KEY)) || [];
}

export function saveBookings(bookings) {
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
}
