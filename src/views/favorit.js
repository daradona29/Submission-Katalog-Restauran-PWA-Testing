/**
 * @typedef {Object} RestaurantData
 * @property {string} id - ID restoran.
 * @property {string} name - Nama restoran.
 * @property {string} city - Kota restoran.
 * @property {number} rating - Rating restoran.
 * @property {string} description - Deskripsi restoran.
 * @property {string} pictureId - ID gambar restoran.
 */

/**
 * Render halaman daftar restoran favorit.
 * @namespace
 */
const favorit = {
  /**
   * Menghasilkan HTML untuk halaman daftar restoran favorit.
   * @return {string} - HTML halaman daftar restoran favorit.
   */
  async render() {
    return `
    <section class="content">
    <div class="explore">
      <h1 class="explore_label" tabindex="0">
      Favorite 
      <span>Restaurant</span>
      </h1>
      <div id="loader" class="loader" hidden></div>
      <div class="posts restaurant-list" id="restaurantList">
      </div>
    </div>
  </section>
      `;
  },

  /**
   * Menjalankan fungsi setelah merender halaman.
   */
  async afterRender() {
    const dbName = 'RestaurantDB';
    const dbVersion = 1;
    let db;
    const storeName = 'favoriteRestaurants';
    const baseUrl = 'https://restaurant-api.dicoding.dev';

    /**
     * Membuka database IndexedDB.
     * @return {Promise} - Resolved saat database terbuka.
     */
    function openDatabase() {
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
          db = event.target.result;
          resolve();
        };

        request.onerror = (event) => {
          reject(event.target.error);
        };
      });
    }

    /**
     * Mengambil data restoran favorit berdasarkan ID dari API.
     * @param {string} id - ID restoran.
     * @return {Promise<RestaurantData>} - Resolved dengan data
     * restoran favorit.
     */
    async function getRestaurantDataByIdFav(id) {
      loader.removeAttribute('hidden'); // Show the loader
      const baseUrl = 'https://restaurant-api.dicoding.dev';
      const endpoint = `/detail/${id}`;
      try {
        const response = await fetch(baseUrl + endpoint);
        const data = await response.json();

        if (data.error == false) {
          const restaurantDetail = data.restaurant;
          return restaurantDetail;
        } else {
          console.error('Error cant get restaurant detail from the API');
        }
      } catch (error) {
        console.error('Error cant get data: ' + error);
      } finally {
        loader.setAttribute('hidden', ''); // Hide the loader
      }
    }

    /**
     * Mengambil semua restoran favorit dari IndexedDB.
     * @return {Promise<RestaurantData[]>} - Resolved dengan
     * daftar restoran favorit.
     */
    async function getAllFavorites() {
      loader.removeAttribute('hidden'); // Show the loader
      try {
        const transaction = db.transaction([storeName], 'readonly');
        const store = transaction.objectStore(storeName);

        return new Promise((resolve, reject) => {
          const request = store.getAll();
          request.onsuccess = (event) => {
            const favorites = event.target.result;
            resolve(favorites);
          };

          request.onerror = (event) => {
            reject(event.target.error);
          };
        });
      } catch (error) {
        console.error('Error getting all favorites:', error);
      } finally {
        loader.setAttribute('hidden', ''); // Hide the loader
      }
    }

    /**
     * Creates a restaurant card element based
     * on the provided restaurant data.
     *
     * @param {Object} restaurant - The data object
     * representing a restaurant.
     * @param {string} restaurant.pictureId - The ID
     *  of the restaurant's picture.
     * @param {string} restaurant.name - The name of
     *  the restaurant.
     * @param {string} restaurant.city - The city
     *  where the restaurant is located.
     * @param {number} restaurant.rating - The rating
     * of the restaurant.
     * @param {string} restaurant.description - The
     * description of the restaurant.
     * @param {string} restaurant.id - The ID of the
     * restaurant.
     * @return {HTMLDivElement} The created
     * restaurant card element.
     */
    function createRestaurantCard(restaurant) {
      const article = document.createElement('article');
      article.classList.add('post-item');

      // Membuat elemen picture untuk gambar responsif
      const picture = document.createElement('picture');

      const sourcemedium = document.createElement('source');
      sourcemedium.srcset =
      baseUrl + '/images/medium/' + restaurant.pictureId;
      sourcemedium.media = '(min-width: 1000px)';
      picture.appendChild(sourcemedium);

      const sourceLarge = document.createElement('source');
      sourceLarge.srcset = baseUrl + '/images/large/' + restaurant.pictureId;
      sourceLarge.media = '(min-width: 600px)';
      picture.appendChild(sourceLarge);

      const img = document.createElement('img');
      img.src = baseUrl + '/images/small/' + restaurant.pictureId;
      img.alt = 'Gambar ' + restaurant.name;
      img.className = 'post-item_thumbnail lazyload';
      picture.appendChild(img);

      const contentDiv = document.createElement('div');
      contentDiv.className = 'post-item_content';

      const name = document.createElement('h2');
      name.className = 'post-item_name';
      name.tabIndex = 0;
      name.style.fontSize = '20px';
      name.textContent = restaurant.name;

      const rating = document.createElement('p');
      rating.className = 'post-item_rating';
      rating.textContent = `${restaurant.rating} / 5 in `;
      const cityLink = document.createElement('a');
      cityLink.className = 'post-item-rating_place';
      cityLink.href = '#';
      cityLink.textContent = restaurant.city;
      rating.appendChild(cityLink);

      const description = document.createElement('p');
      description.className = 'post-item_description';
      description.textContent = restaurant.description;

      const detailLink = document.createElement('a');
      detailLink.textContent = 'Lihat Detail';
      detailLink.className = 'btn-detail';
      detailLink.href = `#/detail/${restaurant.id}`;

      contentDiv.appendChild(name);
      contentDiv.appendChild(rating);
      contentDiv.appendChild(description);
      contentDiv.appendChild(detailLink);

      // Menambahkan elemen picture ke dalam artikel
      article.appendChild(picture);
      article.appendChild(contentDiv);

      return article;
    }

    /**
     * Loads additional restaurant cards
     * and appends them to the specified container.
     *
     * @function
     * @name loadMoreCards
     * @memberof global
     * @description Load additional
     * restaurant cards and append them
     * to the specified container.
     */
    // function loadMoreCards() {
    //   // Load additional cards here
    //   const additionalCardsContainer = document.getElementById(
    //       'additionalCardsContainer',
    //   );
    //   for (let i = 0; i < 4; i++) {
    //     const newRestaurant =
    //       createRestaurantCard(/* Data for the new restaurant */);
    //     additionalCardsContainer.appendChild(newRestaurant);
    //   }
    // }

    try {
      const db = await openDatabase();
      const favoriteRestaurantList = document.getElementById('restaurantList');
      const favorites = await getAllFavorites(db);

      if (favorites.length > 0) {
        favorites.forEach(async (favorite) => {
          loader.removeAttribute('hidden'); // Show the loader
          try {
            const restaurantData = await getRestaurantDataByIdFav(favorite.id);
            const card = createRestaurantCard(restaurantData);
            favoriteRestaurantList.appendChild(card);
          } catch (error) {
            console.error('Error fetching restaurant data:', error);
          } finally {
            loader.setAttribute('hidden', ''); // Hide the loader
          }
        });
      } else {
        favoriteRestaurantList.innerHTML =
          '<div class="no-favorites">Tidak ada restoran favorit.</div>';
      }
    } catch (error) {}
  },
};

export default favorit;
