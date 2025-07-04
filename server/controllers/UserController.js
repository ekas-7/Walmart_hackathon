import Product from '../models/ProductModel.js';
import User from '../models/UserModel.js';
import bcrypt from 'bcryptjs';

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 }); // newest first

    res.status(200).json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    console.error('Get All Products Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching products.',
    });
  }
};

const updateUserProfile = async (req, res) => {
  try {
    const {
      name,
      phone,
      address,
      password,
      userId
    } = req.body;

    const user = await User.findById(userId).select('+password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Update fields
    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (address) user.address = { ...user.address, ...address };

    if (password) {
      if (password.length < 6)
        return res.status(400).json({ message: 'Password must be at least 6 characters' });
      user.password = await bcrypt.hash(password, 10);
    }

    await user.save();
    res.status(200).json({ message: 'Profile updated successfully' });

  } catch (error) {
    res.status(500).json({ message: 'Something went wrong', error: error.message });
  }
};

export { getAllProducts,updateUserProfile };
