import { Router } from 'express';
import bookRouter from './bookRoute.js';

const routes = Router();

routes.use('/book', bookRouter);

export default routes;