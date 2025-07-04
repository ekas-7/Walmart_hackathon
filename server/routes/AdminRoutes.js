
import express from 'express';
import { addProduct,updateProduct,deleteProduct,updateOrderStatus,getAllUsers,getUserById,deleteUser } from '../controllers/AdminController.js';
import upload, { handleMulterError } from '../middlewares/multer.js';
import { authenticateUser } from '../middlewares/authMiddleware.js';

const adminRouter = express.Router();

adminRouter.post('/add-product', upload.array('images', 5), addProduct);
adminRouter.put('/update-product/:id', upload.array('images', 5), updateProduct);
adminRouter.delete('/delete-product/:id', deleteProduct);
adminRouter.put('/update-order-status', updateOrderStatus);

adminRouter.get('/users', getAllUsers);
adminRouter.get('/get-user/:userId', getUserById);
adminRouter.delete('/delete-user/:userId', deleteUser);

adminRouter.use(handleMulterError);

export default adminRouter;