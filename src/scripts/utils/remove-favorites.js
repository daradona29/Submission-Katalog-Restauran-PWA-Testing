// favorite.js

/**
 * Menghapus restoran dari favorit.
 * @param {string} restaurantId - ID restoran.
 * @param {IDBDatabase} db - Database IndexedDB.
 * @param {string} storeName - Nama store di database.
 */
export async function removeFavorite(restaurantId, db, storeName) {
  try {
    if (!restaurantId) {
      throw new Error('Restaurant ID is missing.');
    }
    const transaction = db.transaction([storeName], 'readwrite');
    const store = transaction.objectStore(storeName);
    await store.delete(restaurantId);
    // console.log("Restaurant unfavorited!");
  } catch (error) {
    // console.error("Error unfavoriting restaurant:", error);
    throw error;
  }
}
