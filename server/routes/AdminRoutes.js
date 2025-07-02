
import express from 'express';
import { addProduct } from '../controllers/AdminController.js';
import upload, { handleMulterError } from '../middlewares/multer.js';

const adminRouter = express.Router();

adminRouter.post('/add-product', upload.array('images', 5), addProduct);

adminRouter.use(handleMulterError);

export default adminRouter;