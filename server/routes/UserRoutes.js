import express from 'express';
import { getAllProducts,updateUserProfile } from '../controllers/UserController.js';
import { authenticateUser } from '../middlewares/authMiddleware.js';

const userRouter = express.Router();

userRouter.get('/products', getAllProducts);
userRouter.put('/update-profile',authenticateUser, updateUserProfile);

export default userRouter;