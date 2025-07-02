import Product from '../models/ProductModel.js';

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

export { getAllProducts };
