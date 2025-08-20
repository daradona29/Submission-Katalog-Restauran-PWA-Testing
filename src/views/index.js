/**
 * @typedef {Object} Restaurant
 * @property {string} id - ID restoran.
 * @property {string} name - Nama restoran.
 * @property {string} city - Kota restoran.
 * @property {number} rating - Rating restoran.
 * @property {string} description - Deskripsi restoran.
 * @property {string} pictureId - ID gambar restoran.
 */

/**
 * Render halaman utama dengan daftar restoran.
 * @namespace
 */
const hone = {
  /**
   * Menghasilkan HTML untuk halaman utama.
   * @return {string} - HTML halaman utama.
   */
  async render() {
    return `
        <section class="content">
            <div class="explore">
                <h1 class="explore_label" tabindex="0">
                Explore <span>Restaurant</span>
                </h1>
                <div id="loader" class="loader" hidden></div>
                <div class="posts restaurant-list" id="restaurantList"></div>
                <button id="showAllButton" class="show-all-button">
                Lihat Semua
                </button>
            </div>
        </section>
    `;
  },

  /**
   * Menjalankan fungsi setelah merender halaman.
   */
  async afterRender() {
    const loader = document.getElementById('loader');
    const baseUrl = 'https://restaurant-api.dicoding.dev';
    const endpoint = '/list';
    let restaurants = [];
    const maxDisplayedRestaurants = 9;
    let isAllRestaurantsVisible = false;
    const showAllButton = document.getElementById('showAllButton');

    /**
     * Memperbarui teks tombol "Lihat Semua" berdasarkan
     * status tampilan restoran.
     */
    function updateShowAllButton() {
      showAllButton.textContent = isAllRestaurantsVisible ?
        'Sembunyikan' :
        'Lihat Semua';
    }

    /**
     * Menampilkan daftar restoran.
     * @param {Restaurant[]} restaurants - Daftar restoran.
     */
    function displayRestaurants(restaurants) {
      const restaurantList = document.getElementById('restaurantList');
      restaurantList.innerHTML = '';
      const restaurantsToDisplay = isAllRestaurantsVisible ?
        restaurants :
        restaurants.slice(0, maxDisplayedRestaurants);

      restaurantsToDisplay.forEach((restaurant) => {
        const card = createRestaurantCard(restaurant);
        restaurantList.appendChild(card);
      });

      updateShowAllButton();
    }

    /**
     * Membuat elemen kartu restoran.
     * @param {Restaurant} restaurant - Data restoran.
     * @return {HTMLDivElement} - Kartu restoran.
     */
    // Initialize an Intersection Observer
    const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
            // If the card is in view, load more cards
              loadMoreCards();
            }
          });
        },
        {threshold: 0.5},
    ); // Adjust the threshold as needed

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
    function loadMoreCards() {
      // Load additional cards here
      const additionalCardsContainer = document.getElementById(
          'additionalCardsContainer',
      );
      for (let i = 0; i < 4; i++) {
        const newRestaurant =
          createRestaurantCard(/* Data for the new restaurant */);
        additionalCardsContainer.appendChild(newRestaurant);
      }
    }

    // Attach the Intersection Observer to the last visible card
    const lastCard = document.querySelector('.restaurant-card:last-child');
    if (lastCard) {
      observer.observe(lastCard);
    }

    updateShowAllButton();

    showAllButton.addEventListener('click', () => {
      isAllRestaurantsVisible = !isAllRestaurantsVisible;
      displayRestaurants(restaurants);
      updateShowAllButton();
    });

    /**
     * Mendapatkan data restoran dari API atau cache.
     */
    async function fetchData() {
      try {
        loader.removeAttribute('hidden'); // Show the loader
        const cachedData = await getCachedData(baseUrl + endpoint);

        if (cachedData) {
          restaurants = cachedData.restaurants;
          displayRestaurants(restaurants);
        } else {
          const response = await fetch(baseUrl + endpoint);
          const data = await response.json();

          if (data.error === false) {
            restaurants = data.restaurants;
            displayRestaurants(restaurants);

            // Cache the fetched data
            if ('serviceWorker' in navigator) {
              console.log(data);
              navigator.serviceWorker.controller.postMessage({
                action: 'cache-api-response',
                data,
              });
            }
          }
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        loader.setAttribute('hidden', ''); // Hide the loader
      }
    }

    /**
     * Retrieves cached data from the specified URL.
     * @param {string} url - The URL to retrieve the cached data from.
     * @return {Promise<Object|null>} - A promise that
     * resolves to the cached data as an object, or null
     * if the data is not found in the cache.
     */
    async function getCachedData(url) {
      if ('caches' in window) {
        try {
          loader.removeAttribute('hidden'); // Show the loader
          const cache = await caches.open('restaurants-api');
          const response = await cache.match(url);
          if (response) {
            const data = await response.json();
            return data;
          }
        } catch (error) {
          console.error('Error fetching cached data:', error);
        } finally {
          loader.setAttribute('hidden', ''); // Hide the loader
        }
      }
      return null;
    }

    fetchData();
  },
};

export default hone;
