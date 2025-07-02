import express from 'express';
import { getAllProducts } from '../controllers/UserController.js';

const userRouter = express.Router();

userRouter.get('/products', getAllProducts);

export default userRouter;