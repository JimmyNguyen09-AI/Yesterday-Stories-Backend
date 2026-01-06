import express from 'express';
import routes from './routes.js';

const app = express();
app.use(express.json());

routes(app);
app.use((err, req, res, next) => {
  const message = err?.message || 'Internal Server Error';
  res.status(400).json({ error: message });
});
export default app;
