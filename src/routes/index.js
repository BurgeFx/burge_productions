import songRoutes from './songs.js';
import authRoutes from './auth.js';

const routes = (app) => {
  app.use('/api/auth', authRoutes);
  app.use('/api/songs', songRoutes);
};

export default routes;
