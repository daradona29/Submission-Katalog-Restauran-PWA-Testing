/* eslint new-cap: ["error", { "capIsNew": false }] */
Feature('End To End test for Favorite and Unfavorite Restaurant');

Scenario('User can Favorite and Unfavorite a restaurant', async ({I}) => {
  // Buka halaman pertama
  I.amOnPage('/#');

  // Tunggu hingga semua card tampil
  I.waitForElement('.post-item', 15);

  // Pilih salah satu restoran kemudian klik
  I.click(locate('.post-item').first().find('.btn-detail'));

  // Tunggu hingga halaman detail muncul
  I.waitForElement('#restaurantName', 5);

  // Tekan tombol "Favorite"
  I.click('#favoriteButton');

  // Tunggu hingga teks tombol berubah menjadi "Unfavorite"
  I.waitForText('Unfavorite', 5, '#favoriteButton');

  // Verifikasi bahwa tombol sekarang bertuliskan "Unfavorite"
  I.see('Unfavorite', '#favoriteButton');

  // Kembali ke halaman utama menggunakan navbar
  I.click('Home');

  // Tunggu hingga halaman utama muncul
  I.waitForElement('.post-item', 5);

  // Buka halaman daftar restaurant yang disukai
  I.click('#Navfavorite');

  // Tunggu hingga halaman daftar favorit muncul
  I.waitForElement('.post-item', 5);

  // Klik restaurant yang telah disukai
  I.click(locate('.post-item').first().find('.btn-detail'));

  // Tunggu hingga halaman detail muncul
  I.waitForElement('#restaurantName', 5);

  // Tekan tombol "Unfavorite"
  I.click('#favoriteButton');

  // Tunggu hingga teks tombol berubah menjadi "Favorite"
  I.waitForText('Favorite', 5, '#favoriteButton');

  // Verifikasi bahwa tombol sekarang bertuliskan "Favorite"
  I.see('Favorite', '#favoriteButton');

  // Kembali ke halaman daftar restaurant yang disukai
  I.click('#Navfavorite');

  // Verifikasi bahwa tidak ada restaurant yang disukai di daftar
  I.dontSeeElement('.post-item');
});
