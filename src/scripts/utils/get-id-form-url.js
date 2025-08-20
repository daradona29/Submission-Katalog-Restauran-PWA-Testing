// url.js

/**
 * Mengambil ID restoran dari URL.
 * @return {string} - ID restoran.
 */
export function getRestaurantIdFromUrl() {
  const urlSegments = window.location.hash.split('/');
  const idSegment = urlSegments[urlSegments.length - 1];
  return idSegment;
}
