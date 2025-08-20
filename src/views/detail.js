// detail.js
import {openDatabase} from '../scripts/data/db.js';
import {getRestaurantIdFromUrl} from '../scripts/utils/get-id-form-url.js';
import {getRestaurantDataById} from '../scripts/utils/get-restaurant-id.js';
import {isFavorite} from '../scripts/utils/is-favorites.js';
import {removeFavorite} from '../scripts/utils/remove-favorites.js';
import {addFavorite} from '../scripts/utils/add-favorites.js';
import {toggleFavorite} from '../scripts/utils/toggle-favorite.js';
import {checkFavorite} from '../scripts/utils/check-favorites.js';

/**
 * @typedef {Object} RestaurantData
 * @property {string} id - ID restoran.
 * @property {string} name - Nama restoran.
 * @property {string} address - Alamat restoran.
 * @property {string} city - Kota restoran.
 * @property {string} description - Deskripsi restoran.
 * @property {number} rating - Rating restoran.
 * @property {string} pictureId - ID gambar restoran.
 * @property {Object} menus - Menu restoran.
 * @property {Array<Object>} customerReviews - Ulasan pelanggan.
 */
/**
 * Render halaman detail restoran.
 * @namespace
 */
const detail = {
  /**
   * Menghasilkan HTML untuk halaman detail restoran.
   * @return {string} - HTML halaman detail restoran.
   */
  async render() {
    // JavaScript code inside async render() method
    return `
  <div class="restaurant-detail">
  <div id="loader" class="loader" hidden></div>
      <div class="restaurant-image">
          <img id="smallImage" alt="" />
      </div>
      <div class="restaurant-info">
          <h2 id="restaurantName"></h2>
          <p>Alamat: <span id="restaurantAddress"></span></p>
          <p>Kota: <span id="restaurantCity"></span></p>
          <p>Deskripsi: <span id="restaurantDescription"></span></p>
          <p>Rating: <span id="restaurantRating"></span></p>
          <button class="favorite-button" id="favoriteButton">Favorite</button>
      </div>
      <div class="restaurant-menus">
          <h1>MENU</h1>
          <div class="menu-container">
              <div class="menu food">
                  <h3>Menu Makanan</h3>
                  <ul id="foodMenu"></ul>
              </div>
              <div class="menu drinks">
                  <h3>Menu Minuman</h3>
                  <ul id="drinkMenu"></ul>
              </div>
          </div>
      </div>
      <div class="add-review">
          <h3>Add Your Review</h3>
          <input type="text" id="reviewerName" placeholder="Your name" />
          <textarea id="reviewText" placeholder="Your review"></textarea>
          <button id="submitReviewButton">Submit Review</button>
     </div>
      <div class="customer-reviews">
          <h3>Ulasan Pelanggan</h3>
          <div class="reviews-grid" id="customerReviews"></div>
      </div>
  </div>
`;
  },
  /**
   * Menjalankan fungsi setelah merender halaman.
   * @param {string} id - ID restoran.
   */
  async afterRender() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    const dbName = 'RestaurantDB';
    const dbVersion = 1;
    const storeName = 'favoriteRestaurants';
    const restaurantNameElement = document.getElementById('restaurantName');
    const restaurantAddressElement =
      document.getElementById('restaurantAddress');
    const restaurantCityElement = document.getElementById('restaurantCity');
    const restaurantDescriptionElement = document.getElementById(
        'restaurantDescription',
    );
    const restaurantRatingElement = document.getElementById('restaurantRating');
    const smallImageElement = document.getElementById('smallImage');
    const foodMenuElement = document.getElementById('foodMenu');
    const drinkMenuElement = document.getElementById('drinkMenu');
    const customerReviewsElement = document.getElementById('customerReviews');
    let db;
    /**
     * Inisialisasi halaman detail restoran.
     */
    async function init() {
      loader.removeAttribute('hidden'); // Show the loader
      try {
        db = await openDatabase(dbName, dbVersion, storeName);
        const favButton = document.getElementById('favoriteButton');

        if (!favButton.hasAttribute('data-listener-added')) {
          favButton.addEventListener('click', () =>
            toggleFavorite(
                db,
                storeName,
                getRestaurantIdFromUrl,
                getRestaurantDataById,
                isFavorite,
                removeFavorite,
                addFavorite,
                checkFavorite,
            ),
          );

          favButton.setAttribute('data-listener-added', 'true');
        }

        await checkFavorite(db, storeName, getRestaurantIdFromUrl, isFavorite);
      } catch (error) {
        console.error('Error opening database:', error);
      } finally {
        loader.setAttribute('hidden', ''); // Hide the loader
      }
    }

    /**
     * Mengambil detail restoran dari API dan mengisi data restoran.
     * @param {string} restaurantId - ID restoran.
     */
    async function fetchRestaurantDetail(restaurantId) {
      const baseUrl = 'https://restaurant-api.dicoding.dev';
      const endpoint = `/detail/${restaurantId}`;

      try {
        const response = await fetch(baseUrl + endpoint);
        const data = await response.json();

        if (data.error == false) {
          const restaurantDetail = data.restaurant;
          fillRestaurantData(restaurantDetail);
        } else {
          // console.error("Error fetching restaurant detail from the API");
        }
      } catch (error) {
        // console.error("Error fetching data: " + error);
      }
    }

    /**
     * Mengisi data restoran ke halaman detail.
     * @param {RestaurantData} restaurantDetail - Data restoran.
     */
    function fillRestaurantData(restaurantDetail) {
      restaurantNameElement.textContent = restaurantDetail.name;
      restaurantAddressElement.textContent = restaurantDetail.address;
      restaurantCityElement.textContent = restaurantDetail.city;
      restaurantDescriptionElement.textContent = restaurantDetail.description;
      restaurantRatingElement.textContent = restaurantDetail.rating;

      smallImageElement.src = `https://restaurant-api.dicoding.dev/images/small/${restaurantDetail.pictureId}`;
      smallImageElement.alt = restaurantDetail.name;

      foodMenuElement.innerHTML = restaurantDetail.menus.foods
          .map((food) => `<li>${food.name}</li>`)
          .join('');
      drinkMenuElement.innerHTML = restaurantDetail.menus.drinks
          .map((drink) => `<li>${drink.name}</li>`)
          .join('');

      customerReviewsElement.innerHTML = restaurantDetail.customerReviews
          .map(
              (review) => `
    <li>
      <p>Nama: ${review.name}</p>
      <p>Ulasan: ${review.review}</p>
      <p>Tanggal: ${review.date}</p>
    </li>
  `,
          )
          .join('');
    }

    const restaurantId = getRestaurantIdFromUrl();

    if (restaurantId) {
      fetchRestaurantDetail(restaurantId);
    }

    const submitReviewButton = document.getElementById('submitReviewButton');
    const reviewerName = document.getElementById('reviewerName');
    const reviewText = document.getElementById('reviewText');

    submitReviewButton.addEventListener('click', async () => {
      const name = reviewerName.value.trim();
      const review = reviewText.value.trim();
      if (name && review) {
        await postReview(name, review);
      } else {
        alert('Please enter both your name and review.');
      }
    });

    /**
     * Posts a review for a restaurant.
     * @param {string} name - The name of the reviewer.
     * @param {string} review - The review content.
     * @return {Promise<void>} - A promise that resolves when
     * the review is successfully submitted.
     */
    async function postReview(name, review) {
      const restaurantId = getRestaurantIdFromUrl();
      const url = 'https://restaurant-api.dicoding.dev/review';
      const reviewData = {
        id: restaurantId,
        name: name,
        review: review,
      };

      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(reviewData),
        });
        const responseData = await response.json();
        if (responseData.error) {
          console.error('Failed to submit review:', responseData.message);
        } else {
          alert('Review submitted successfully!');
          updateReviewsUI(responseData.customerReviews);
          // Optionally clear the input fields
          reviewerName.value = '';
          reviewText.value = '';
        }
      } catch (error) {
        console.error('Error submitting review:', error);
      }
    }

    /**
     * Updates the UI with the provided reviews.
     *
     * @param {Array} reviews - The array of reviews to be displayed.
     * @return {void}
     */
    function updateReviewsUI(reviews) {
      const customerReviewsElement = document.getElementById('customerReviews');
      customerReviewsElement.innerHTML = reviews
          .map(
              (review) => `
          <li>
            <p>Nama: <strong>${review.name}</strong></p>
            <p>Ulasan: ${review.review}</p>
            <p>Tanggal: ${review.date}</p>
          </li>
          `,
          )
          .join('');
    }

    init();
  },
};

export default detail;
