import express from 'express';
import { signup, signin } from '../controllers/AuthController.js';

const authRouter = express.Router();

authRouter.post('/signup', signup);
authRouter.post('/signin', signin);

export default authRouter;