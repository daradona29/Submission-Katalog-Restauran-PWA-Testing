// favorite.js

/**
 * Melakukan transaksi data ke indexdb.
 * @param {IDBDatabase} db - Database IndexedDB.
 * @param {string} storeName - Nama store di database.
 * @param {function} getRestaurantIdFromUrl - Fungsi
 * untuk mendapatkan ID restoran dari URL.
 * @param {function} getRestaurantDataById - Fungsi
 * untuk mendapatkan data restoran berdasarkan ID.
 * @param {function} isFavorite - Fungsi untuk
 * mengecek apakah restoran adalah favorit.
 * @param {function} removeFavorite - Fungsi
 * untuk menghapus restoran dari favorit.
 * @param {function} addFavorite - Fungsi
 * untuk menambahkan restoran ke favorit.
 * @param {function} checkFavorite - Fungsi
 * untuk mengecek status favorit restoran.
 */
export async function toggleFavorite(
    db,
    storeName,
    getRestaurantIdFromUrl,
    getRestaurantDataById,
    isFavorite,
    removeFavorite,
    addFavorite,
    checkFavorite,
) {
  let restaurantId;
  if (typeof getRestaurantIdFromUrl === 'function') {
    restaurantId = getRestaurantIdFromUrl();
  } else {
    restaurantId = getRestaurantIdFromUrl;
  }

  try {
    const restaurantData = await getRestaurantDataById(restaurantId);
    const restaurantName = restaurantData.name;

    const isFav = await isFavorite(restaurantId, db, storeName);
    if (isFav) {
      await removeFavorite(restaurantId, db, storeName);
    } else {
      await addFavorite(restaurantId, restaurantName, db, storeName);
    }
    await checkFavorite(db, storeName, getRestaurantIdFromUrl, isFavorite);
  } catch (error) {
    console.error('Error toggling favorite:', error);
  }
}
