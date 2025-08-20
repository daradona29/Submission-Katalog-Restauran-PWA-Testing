import DrawerInitiator from '../scripts/utils/drawer-initiator.js';
import UrlParser from '../scripts/routes/url-parser.js';
import routes from '../scripts/routes/routes.js';

/**
 * class app.
 * @param {TipeParameter1} parameter1 - Deskripsi parameter 1.
 */
class App {
  /**
   * Represents the App class.
   * @constructor
   * @param {Object} options - The options for the App class.
   * @param {HTMLElement} options.button - The button element.
   * @param {HTMLElement} options.drawer - The drawer element.
   * @param {HTMLElement} options.content - The content element.
   */
  constructor({button, drawer, content}) {
    this._button = button;
    this._drawer = drawer;
    this._content = content;
    this._skipLink = document.getElementById('skip-link');

    this._initialAppShell();
  }

  /**
   * Initializes the app shell.
   */
  _initialAppShell() {
    DrawerInitiator.init({
      button: this._button,
      drawer: this._drawer,
      content: this._content,
    });
    this._setupSkipLink();
  }

  /**
   * Sets up the skip link functionality.
   * When the skip link is clicked, it prevents the
   * default behavior and focuses on the content area.
   */
  _setupSkipLink() {
    this._skipLink.addEventListener('click', (event) => {
      event.preventDefault();
      this._content.focus(); // Make sure your content area can receive focus
    });
  }
  /**
   * Renders the page based on the active URL.
   */
  async renderPage() {
    const url = UrlParser.parseActiveUrlWithCombiner();
    if (!routes[url]) {
      return;
    }
    const page = routes[url];
    this._content.innerHTML = await page.render();
    await page.afterRender();
    this._content.setAttribute('tabindex', '-1');
  }
}

export default App;
