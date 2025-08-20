import 'regenerator-runtime'; // for async await transpile
import '../styles/main.css';
import App from '../views/app.js';
import swRegister from './utils/sw-register.js';
import 'lazysizes';
import 'lazysizes/plugins/parent-fit/ls.parent-fit.js';

document.addEventListener('DOMContentLoaded', function() {
  const app = new App({
    button: document.querySelector('#nav-icon'),
    drawer: document.querySelector('#navigationDrawer'),
    content: document.querySelector('#main-content'),
  });

  window.addEventListener('hashchange', () => {
    app.renderPage();
  });

  window.addEventListener('load', () => {
    app.renderPage();
    swRegister();
  });

  const navIcon = document.getElementById('nav-icon');
  const navList = document.getElementById('nav-list');

  // Toggle navigation menu visibility
  /**
   * Toggles the navigation menu by adding the
   * 'sembunyi' class from the navList element.
   */
  function toggleNavMenu() {
    navList.classList.toggle('sembunyi');
  }

  navIcon.addEventListener('click', toggleNavMenu);

  // Enter key handling for hamburger icon focus
  navIcon.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      toggleNavMenu();
    }
  });

  // Setup for navigation links to respond to Enter key
  const navLinks = document.querySelectorAll('#nav-list li a');
  navLinks.forEach((link) => {
    link.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        console.log('Enter pressed on link:', link.textContent);
      }
    });
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
          .register('/sw.js')
          .then((registration) => {
            console.log(
                'Service Worker registered with scope:',
                registration.scope,
            );
          })
          .catch((error) => {
            console.error('Service Worker registration failed:', error);
          });
    });
  }
});

let deferredPrompt;
const btnAdd = document.getElementById('add-to-home-screen');

window.addEventListener('beforeinstallprompt', (e) => {
  // Prevent the default prompt display
  e.preventDefault();
  // Stash the event so it can be triggered later.
  deferredPrompt = e;
  // Show the button
  btnAdd.style.display = 'block';
});

btnAdd.addEventListener('click', (event) => {
  // Hide the button
  btnAdd.style.display = 'none';
  // Show the prompt
  if (deferredPrompt) {
    deferredPrompt.prompt();
    // Wait for the user to respond to the prompt
    deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        console.log('User accepted the A2HS prompt');
      } else {
        console.log('User dismissed the A2HS prompt');
      }
      deferredPrompt = null;
    });
  }
});

window.addEventListener('appinstalled', (evt) => {
  // Log app installation
  console.log('Application was installed.');
});
