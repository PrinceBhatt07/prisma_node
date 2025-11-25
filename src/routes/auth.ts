import {Router} from 'express';
import {signup} from '../controllers/authController';
const authRoutes: Router = Router();

authRoutes.get('/signup', signup);

export default authRoutes;