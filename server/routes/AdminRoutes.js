import express from 'express';
import { addProduct,updateProduct,deleteProduct,updateOrderStatus,getAllUsers,getUserById,deleteUser,getAllOrders,getDashboardStats } from '../controllers/AdminController.js';
// Import additional admin controllers
import { getAllProducts } from '../controllers/UserController.js';
import upload, { handleMulterError } from '../middlewares/multer.js';
import { authenticateAdmin } from '../middlewares/authMiddleware.js';

const adminRouter = express.Router();

// Product management routes
adminRouter.post('/add-product', upload.array('images', 5), authenticateAdmin, addProduct);
adminRouter.put('/update-product/:id', upload.array('images', 5),authenticateAdmin,updateProduct);
adminRouter.delete('/delete-product/:id', authenticateAdmin, deleteProduct);
adminRouter.get('/products', authenticateAdmin, getAllProducts);

// Order management routes
adminRouter.put('/update-order-status', authenticateAdmin, updateOrderStatus);
adminRouter.get('/orders', authenticateAdmin, getAllOrders);

// User management routes
adminRouter.get('/users', authenticateAdmin, getAllUsers);
adminRouter.get('/get-user/:userId', authenticateAdmin, getUserById);
adminRouter.delete('/delete-user/:userId', authenticateAdmin, deleteUser);

// Dashboard routes
adminRouter.get('/dashboard-stats', authenticateAdmin, getDashboardStats);

adminRouter.use(handleMulterError);

export default adminRouter;