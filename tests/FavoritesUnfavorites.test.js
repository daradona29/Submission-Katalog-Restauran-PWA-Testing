import {openDatabase} from '../src/scripts/data/db.js';
import {isFavorite} from '../src/scripts/utils/is-favorites.js';
import {removeFavorite} from '../src/scripts/utils/remove-favorites.js';
import {addFavorite} from '../src/scripts/utils/add-favorites.js';

describe('Favorites Tests', () => {
  let db;

  beforeAll(async () => {
    const dbName = 'RestaurantDB';
    const dbVersion = 1;
    const storeName = 'favoriteRestaurants';
    db = await openDatabase(dbName, dbVersion, storeName);
  });

  afterAll(async () => {
    db.close();
  });

  test('Scenario 1: Restaurant is not favorited', async () => {
    // Ensure the restaurant is not favorited before the test
    const restaurantId = 'rqdv5juczeskfw1e867';
    const isFavBefore = await isFavorite(
        restaurantId,
        db,
        'favoriteRestaurants',
    );
    expect(isFavBefore).toBe(false);
  });

  test('Scenario 2: Favorite button is displayed', () => {
    const favButton = document.getElementById('favoriteButton');
    expect(favButton).toBeDefined();
  });

  test('Scenario 3: User clicks the favorite button', async () => {
    let clicked = false;
    document.body.innerHTML = `
      <button class="favorite-button" id="favoriteButton">Favorite</button>
    `;

    const favButton = document.getElementById('favoriteButton');
    favButton.addEventListener('click', async () => {
      clicked = true;
    });

    // Dispatch a click event to the favorite button
    favButton.click();

    expect(clicked).toBe(true);
  });

  test('Scenario 4: Restaurant is added to favorites', async () => {
    const restaurantId = 'uewq1zg2zlskfw1e867';
    const restaurantName = 'Kafein';
    const storeName = 'favoriteRestaurants';
    await addFavorite(restaurantId, restaurantName, db, storeName);

    // Check if the restaurant is favorited
    const isFavAfter = await isFavorite(restaurantId, db, storeName);
    expect(isFavAfter).toBe(true);
  });

  test('Scenario 4a: Restaurant is already favorited', async () => {
    const restaurantId = 'uewq1zg2zlskfw1e867';
    const restaurantName = 'Kafein';
    const storeName = 'favoriteRestaurants';

    // Add the restaurant to favorites
    await addFavorite(restaurantId, restaurantName, db, storeName);

    // Try adding the same restaurant again
    await addFavorite(restaurantId, restaurantName, db, storeName);

    // Check if the restaurant is still favorited
    const isFavAfter = await isFavorite(restaurantId, db, storeName);
    expect(isFavAfter).toBe(true);
  });

  test('Scenario 4a: Restaurant is already favorited', async () => {
    const restaurantId = 'uewq1zg2zlskfw1e867';
    const restaurantName = 'Kafein';
    const storeName = 'favoriteRestaurants';

    // Add the restaurant to favorites
    await addFavorite(restaurantId, restaurantName, db, storeName);

    // Try adding the same restaurant again
    await addFavorite(restaurantId, restaurantName, db, storeName);

    // Check if the restaurant is still favorited
    const isFavAfter = await isFavorite(restaurantId, db, storeName);
    expect(isFavAfter).toBe(true);
  });

  test('Scenario 4b: Restaurant ID is missing', async () => {
    const restaurantName = 'Kafein';
    const storeName = 'favoriteRestaurants';

    await expect(
        addFavorite(null, restaurantName, db, storeName),
    ).rejects.toThrowError('Restaurant ID is missing.');
  });
});

describe('Unfavorite Tests', () => {
  let db;

  beforeAll(async () => {
    const dbName = 'RestaurantDB';
    const dbVersion = 1;
    const storeName = 'favoriteRestaurants';
    db = await openDatabase(dbName, dbVersion, storeName);
  });

  afterAll(async () => {
    db.close();
  });

  test('Scenario 1: Restaurant is favorited', async () => {
    // Ensure the restaurant is favorited before the test
    const restaurantId = 'uewq1zg2zlskfw1e867';
    const isFavBefore = await isFavorite(
        restaurantId,
        db,
        'favoriteRestaurants',
    );
    expect(isFavBefore).toBe(true);
  });

  test('Scenario 2: Unfavorite button is displayed', () => {
    const unfavButton = document.getElementById('unfavoriteButton');
    expect(unfavButton).toBeDefined();
  });

  test('Scenario 3: User clicks the unfavorite button', async () => {
    let clicked = false;
    document.body.innerHTML = `
        <button class="unfavorite-button" 
        id="unfavoriteButton">Unfavorite</button>
      `;

    const unfavButton = document.getElementById('unfavoriteButton');
    unfavButton.addEventListener('click', async () => {
      clicked = true;
    });

    // Dispatch a click event to the unfavorite button
    unfavButton.click();

    expect(clicked).toBe(true);
  });

  test('Scenario 4: Restaurant is removed from favorites', async () => {
    const restaurantId = 'uewq1zg2zlskfw1e867';
    const storeName = 'favoriteRestaurants';
    await removeFavorite(restaurantId, db, storeName);

    // Check if the restaurant is unfavorited
    const isFavAfter = await isFavorite(restaurantId, db, storeName);
    expect(isFavAfter).toBe(false);
  });

  test('Scenario 4a: Restaurant is not in favorites', async () => {
    const restaurantId = 'uewq1zg2zlskfw1e867';
    const storeName = 'favoriteRestaurants';

    // Try removing a restaurant that is not in favorites
    await removeFavorite(restaurantId, db, storeName);

    // Check if the restaurant is still not in favorites
    const isFavAfter = await isFavorite(restaurantId, db, storeName);
    expect(isFavAfter).toBe(false);
  });

  test('Scenario 4b: Restaurant ID is missing', async () => {
    const storeName = 'favoriteRestaurants';

    await expect(removeFavorite(null, db, storeName)).rejects.toThrowError(
        'Restaurant ID is missing.',
    );
  });
});
