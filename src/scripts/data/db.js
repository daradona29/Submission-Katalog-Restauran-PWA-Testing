// indexeddb.js

/**
 * Membuka database IndexedDB.
 * @param {string} dbName - Nama database.
 * @param {number} dbVersion - Versi database.
 * @param {string} storeName - Nama store di database.
 * @return {Promise<IDBDatabase>} - Resolved saat database terbuka.
 */
export function openDatabase(dbName, dbVersion, storeName) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(dbName, dbVersion);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(storeName)) {
        const store = db.createObjectStore(storeName, {keyPath: 'id'});
        store.createIndex('name', 'name', {unique: false});
      }
    };

    request.onsuccess = (event) => {
      const db = event.target.result;
      resolve(db);
    };

    request.onerror = (event) => {
      reject(event.target.error);
    };
  });
}
