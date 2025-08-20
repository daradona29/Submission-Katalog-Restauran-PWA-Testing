import home from '../../views/index.js';
import favorites from '../../views/favorit.js';
import Detail from '../../views/detail.js';

const routes = {
  '/': home,
  '/home': home,
  '/favorites': favorites,
  '/detail/:id': Detail,
};

export default routes;
