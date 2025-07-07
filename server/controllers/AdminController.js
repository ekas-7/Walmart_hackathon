// controllers/AdminController.js
import Product from '../models/ProductModel.js';
import Order from '../models/OrderModel.js';
import User from '../models/UserModel.js';
import { uploadImage } from '../config/cloudinary.js';
import { cleanupTempFiles } from '../middlewares/multer.js';

const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      discountedPrice,
      stock,
      category,
      brand,
      isFeatured
    } = req.body;

    // Check if required fields are provided
    if (!name || !description || !price || !stock || !category || !brand) {
      // Clean up uploaded files if validation fails
      if (req.files && req.files.length > 0) {
        cleanupTempFiles(req.files);
      }
      return res.status(400).json({
        success: false,
        message: 'All required fields must be filled.'
      });
    }

    // Check if images are uploaded
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one product image is required.'
      });
    }

    // Upload images to Cloudinary
    const imageUploadPromises = req.files.map(file => 
      uploadImage(file.path, {
        folder: 'products',
        transformation: [
          { width: 800, height: 800, crop: 'limit' },
          { quality: 'auto' }
        ]
      })
    );

    const uploadResults = await Promise.all(imageUploadPromises);

    // Clean up temporary files after successful upload
    cleanupTempFiles(req.files);

    // Extract image URLs and public IDs
    const images = uploadResults.map(result => ({
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height
    }));

    // Create product with uploaded image URLs
    const product = await Product.create({
      name,
      description,
      price: parseFloat(price),
      discountedPrice: discountedPrice ? parseFloat(discountedPrice) : null,
      stock: parseInt(stock),
      category,
      brand,
      images,
      isFeatured: isFeatured === 'true' || isFeatured === true,
    });

    res.status(201).json({
      success: true,
      message: 'Product added successfully',
      product,
    });

  } catch (error) {
    // Clean up temporary files in case of error
    if (req.files && req.files.length > 0) {
      cleanupTempFiles(req.files);
    }
    
    console.error('Add Product Error:', error.message);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error while adding product.'
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`Updating product with ID: ${id}`);
    
    const updateData = req.body;

    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    Object.keys(updateData).forEach((key) => {
      if (key in product) {
        product[key] = updateData[key];
      }
    });

    await product.save();

    res.status(200).json({ message: 'Product updated successfully', product });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    await product.deleteOne();

    res.status(200).json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { status,orderId,userId } = req.body;

    const validStatuses = ['Processing', 'Shipped', 'Delivered', 'Cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid order status' });
    }

    const order = await Order.findOne({ _id: orderId, user: userId });

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found for this user' });
    }

    order.orderStatus = status;

    if (status === 'Delivered') {
      order.deliveredAt = new Date();
    }

    await order.save();

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      order,
    });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password'); // exclude password
    res.status(200).json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch users', error: err.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch user', error: err.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findByIdAndDelete(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({ success: true, message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to delete user', error: err.message });
  }
};

// Additional admin functions
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .populate('orders.product', 'name price images brand')
      .sort({ createdAt: -1 });

    res.status(200).json({ 
      success: true, 
      count: orders.length,
      orders 
    });
  } catch (err) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch orders', 
      error: err.message 
    });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    
    // Calculate total revenue
    const orders = await Order.find({ 'paymentInfo.status': 'paid' });
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);

    // Get recent orders
    const recentOrders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalRevenue,
        recentOrders
      }
    });
  } catch (err) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch dashboard stats', 
      error: err.message 
    });
  }
};


export { addProduct,updateProduct,deleteProduct,updateOrderStatus, getAllUsers,getUserById,deleteUser, getAllOrders, getDashboardStats };