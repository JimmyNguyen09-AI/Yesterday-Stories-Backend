import users from './modules/users/users.routes.js';
import stories from './modules/stories/stories.routes.js';
import bookmarks from './modules/bookmarks/bookmarks.routes.js';
export default (app) => {
  app.use('/api/users', users);
  app.use('/api/stories', stories);
  app.use('/api/bookmarks', bookmarks);
};
