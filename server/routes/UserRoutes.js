import express from 'express';
import { getAllProducts,updateUserProfile,placeOrder,getSingleProduct,addToCart,updateCartQuantity,removeFromCart,
    addToWishlist, removeFromWishlist, getWishlist,getAllOrders, getSingleOrder,
    addReview, updateReview, deleteReview, getAllReviews
 } from '../controllers/UserController.js';
import { authenticateUser } from '../middlewares/authMiddleware.js';

const userRouter = express.Router();

userRouter.get('/products', getAllProducts);
userRouter.put('/update-profile',authenticateUser, updateUserProfile);
userRouter.post('/place-order', authenticateUser, placeOrder);
userRouter.get('/get-product/:id', getSingleProduct);

//cart routes
userRouter.post('/add-to-cart', authenticateUser, addToCart);
userRouter.put('/update-cart-quantity', authenticateUser, updateCartQuantity);
userRouter.delete('/remove-from-cart', authenticateUser, removeFromCart);

//wishlist routes
userRouter.post('/add-to-wishlist', authenticateUser, addToWishlist);
userRouter.delete('/remove-from-wishlist', authenticateUser, removeFromWishlist);
userRouter.get('/wishlist', authenticateUser, getWishlist);

//order routes
userRouter.get('/orders', authenticateUser, getAllOrders);
userRouter.get('/order/:id', authenticateUser, getSingleOrder);

//review routes
userRouter.post('/add-review', authenticateUser, addReview);
userRouter.put('/update-review', authenticateUser, updateReview);
userRouter.delete('/delete-review', authenticateUser, deleteReview);
userRouter.get('/reviews/:productId', getAllReviews);

export default userRouter;