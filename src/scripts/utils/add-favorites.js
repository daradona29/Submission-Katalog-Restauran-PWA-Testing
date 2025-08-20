// favorite.js

/**
 * Menambahkan restoran ke favorit.
 * @param {string} restaurantId - ID restoran.
 * @param {string} restaurantName - Nama restoran.
 * @param {IDBDatabase} db - Database IndexedDB.
 * @param {string} storeName - Nama store di database.
 */
export async function addFavorite(restaurantId, restaurantName, db, storeName) {
  try {
    if (!restaurantId) {
      throw new Error('Restaurant ID is missing.');
    }

    const transaction = db.transaction([storeName], 'readwrite');
    const store = transaction.objectStore(storeName);

    const dataRestaurant = {id: restaurantId, name: restaurantName};

    await store.add(dataRestaurant);

    console.log('Restaurant added to favorites.');
  } catch (error) {
    console.error('Error adding restaurant to favorites:', error);
    throw error;
  }
}
