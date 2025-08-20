// favorite.js

/**
 * Mengecek status favorit restoran.
 * @param {IDBDatabase} db - Database IndexedDB.
 * @param {string} storeName - Nama store di database.
 * @param {function} getRestaurantIdFromUrl - Fungsi
 * untuk mendapatkan ID restoran dari URL.
 * @param {function} isFavorite - Fungsi untuk
 * mengecek apakah restoran adalah favorit.
 */
export async function checkFavorite(
    db,
    storeName,
    getRestaurantIdFromUrl,
    isFavorite,
) {
  let restaurantId;
  if (typeof getRestaurantIdFromUrl === 'function') {
    restaurantId = getRestaurantIdFromUrl();
  } else {
    restaurantId = getRestaurantIdFromUrl;
  }

  try {
    const isFav = await isFavorite(restaurantId, db, storeName);
    const favoriteButton = document.getElementById('favoriteButton');
    favoriteButton.textContent = isFav ? 'Unfavorite' : 'Favorite';
  } catch (error) {
    // Handle any errors here
    console.error('Error checking favorite status:', error);
  }
}
