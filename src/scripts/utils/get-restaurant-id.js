// api.js
// import fetch from 'node-fetch';

/**
 * Mengambil data restoran berdasarkan ID.
 * @param {string} id - ID restoran.
 * @return {Promise<RestaurantData>} - Resolved dengan data restoran.
 */
export async function getRestaurantDataById(id) {
  const baseUrl = 'https://restaurant-api.dicoding.dev';
  const endpoint = `/detail/${id}`;

  try {
    console.log(id);
    const response = await fetch(baseUrl + endpoint);
    const data = await response.json();

    if (data.error === false) {
      const restaurantDetail = data.restaurant;
      return restaurantDetail;
    } else {
      console.error('Error cant get restaurant detail from the API');
    }
  } catch (error) {
    console.error('Error cant get data: ' + error);
  }
}
