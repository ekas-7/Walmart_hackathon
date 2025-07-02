// controllers/AdminController.js
import Product from '../models/ProductModel.js';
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

export { addProduct };