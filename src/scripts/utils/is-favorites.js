// favorite.js

/**
 * Mengecek apakah restoran adalah favorit.
 * @param {string} restaurantId - ID restoran.
 * @param {IDBDatabase} db - Database IndexedDB.
 * @param {string} storeName - Nama store di database.
 * @return {Promise<boolean>} - Resolved dengan status favorit.
 */
export async function isFavorite(restaurantId, db, storeName) {
  try {
    const transaction = db.transaction([storeName], 'readonly');
    const store = transaction.objectStore(storeName);

    return new Promise((resolve, reject) => {
      const request = store.get(restaurantId);

      request.onsuccess = (event) => {
        const restaurant = event.target.result;
        const isFav = restaurant !== undefined;
        resolve(isFav);
      };

      request.onerror = (event) => {
        reject(event.target.error);
      };
    });
  } catch (error) {
    throw error;
  }
}
