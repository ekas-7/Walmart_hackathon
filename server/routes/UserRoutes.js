import express from 'express';
import { getAllProducts,getUserProfile,getCart,updateUserProfile,placeOrder,getSingleProduct,addToCart,updateCartQuantity,removeFromCart,
    addToWishlist, removeFromWishlist, getWishlist,getAllOrders, getSingleOrder,
    addReview, updateReview, deleteReview, getAllReviews, getCategories, getFeaturedProducts
 } from '../controllers/UserController.js';
import { authenticateUser } from '../middlewares/authMiddleware.js';

const userRouter = express.Router();

// Product routes
userRouter.get('/products', getAllProducts);
userRouter.get('/get-product/:id', getSingleProduct);
userRouter.get('/categories', getCategories);
userRouter.get('/featured-products', getFeaturedProducts);

// Profile routes
userRouter.get('/profile', authenticateUser, getUserProfile);
userRouter.put('/update-profile',authenticateUser, updateUserProfile);

// Order routes
userRouter.post('/place-order', authenticateUser, placeOrder);
userRouter.get('/orders', authenticateUser, getAllOrders);
userRouter.get('/order/:id', authenticateUser, getSingleOrder);

// Cart routes
userRouter.get('/cart', authenticateUser, getCart);
userRouter.post('/add-to-cart', authenticateUser, addToCart);
userRouter.put('/update-cart-quantity', authenticateUser, updateCartQuantity);
userRouter.delete('/remove-from-cart', authenticateUser, removeFromCart);

// Wishlist routes
userRouter.post('/add-to-wishlist', authenticateUser, addToWishlist);
userRouter.delete('/remove-from-wishlist', authenticateUser, removeFromWishlist);
userRouter.get('/wishlist', authenticateUser, getWishlist);

// Review routes
userRouter.post('/add-review', authenticateUser, addReview);
userRouter.put('/update-review', authenticateUser, updateReview);
userRouter.delete('/delete-review', authenticateUser, deleteReview);
userRouter.get('/reviews/:productId', getAllReviews);

export default userRouter;