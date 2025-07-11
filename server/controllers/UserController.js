import Product from '../models/ProductModel.js';
import User from '../models/UserModel.js';
import bcrypt from 'bcryptjs';
import Order from '../models/OrderModel.js';

const getAllProducts = async (req, res) => {
  try {
    const { search, category, minPrice, maxPrice, sort, page = 1, limit = 20 } = req.query;
    
    // Build filter object
    let filter = {};
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (category) {
      filter.category = { $regex: category, $options: 'i' };
    }
    
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }

    // Build sort object
    let sortOption = { createdAt: -1 }; // default sort by newest
    if (sort) {
      switch (sort) {
        case 'price_asc':
          sortOption = { price: 1 };
          break;
        case 'price_desc':
          sortOption = { price: -1 };
          break;
        case 'rating':
          sortOption = { ratings: -1 };
          break;
        case 'name':
          sortOption = { name: 1 };
          break;
      }
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const products = await Product.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(parseInt(limit));
      
    const totalProducts = await Product.countDocuments(filter);
    const totalPages = Math.ceil(totalProducts / parseInt(limit));

    res.status(200).json({
      success: true,
      count: products.length,
      totalProducts,
      totalPages,
      currentPage: parseInt(page),
      products
    });
  } catch (error) {
    console.error('Get All Products Error:', error.message);
    res.status(500).json({
      success: false,
      message: error.message,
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
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const placeOrder = async (req, res) => {
  try {
    const {
      userId,
      orders,
      shippingInfo,
      paymentInfo
    } = req.body;

    if (!orders || orders.length === 0)
      return res.status(400).json({ message: 'No order items provided' });

    // Calculate itemsPrice
    let itemsPrice = 0;

    for (const item of orders) {
      const product = await Product.findById(item.product);
      if (!product) return res.status(404).json({ message: 'Product not found' });

      itemsPrice += product.price * item.quantity;
    }

    const taxPrice = +(0.18 * itemsPrice).toFixed(2); // 18% GST
    const shippingPrice = itemsPrice > 1000 ? 0 : 50; // Free shipping above ₹1000
    const totalPrice = +(itemsPrice + taxPrice + shippingPrice).toFixed(2);

    const newOrder = new Order({
      user: userId,
      orders,
      shippingInfo,
      paymentInfo,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
      paymentInfo: {
        ...paymentInfo,
        paidAt: paymentInfo.status === 'paid' ? new Date() : null
      }
    });

    await newOrder.save();

    await User.findByIdAndUpdate(
      userId,
      { $push: { orders: newOrder._id } },
      { new: true }
    );

    res.status(201).json({
      message: 'Order placed successfully',
      orderId: newOrder._id,
      order: newOrder
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,

    });
  }
};

const getSingleProduct = async (req, res) => {
  try {
    const productId = req.params.id;

    const product = await Product.findById(productId).populate("reviews.user", "name");

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, product });
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1, userId } = req.body;

    const user = await User.findById(userId);
    const product = await Product.findById(productId);

    if (!user || !product) {
      return res.status(404).json({ success: false, message: 'User or Product not found' });
    }

    const cartItemIndex = user.cart.findIndex(
      (item) => item.productId.toString() === productId
    );

    if (cartItemIndex > -1) {
      // If product already in cart, update quantity and total
      user.cart[cartItemIndex].quantity = quantity;
      user.cart[cartItemIndex].total =
        user.cart[cartItemIndex].price * user.cart[cartItemIndex].quantity;
    } else {
      // Add new product to cart
      user.cart.push({
        productId: product._id.toString(),
        productName: product.name,
        price: product.price,
        quantity: quantity,
        total: product.price * quantity,
        image: product.image,
        category: product.category,
      });
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Product added to cart',
      cart: user.cart,
    });
  } catch (error) {
    console.error('Error adding to cart:', error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateCartQuantity = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user?.id || req.body.userId;

    console.log('Update cart quantity request:', { productId, quantity, userId });

    if (!productId || !userId) {
      return res.status(400).json({ success: false, message: 'Product ID and User ID are required' });
    }

    if (quantity < 1) {
      return res.status(400).json({ success: false, message: 'Quantity must be at least 1' });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // For demo products, search by string productId
    const cartItem = user.cart.find(item => item.productId === productId);

    if (!cartItem) {
      return res.status(404).json({ success: false, message: 'Product not in cart' });
    }

    cartItem.quantity = quantity;
    cartItem.total = cartItem.price * quantity; // Update total
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Cart updated successfully',
      cart: user.cart,
    });
  } catch (error) {
    console.error('Error updating cart quantity:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user?.id || req.body.userId;

    console.log('Remove from cart request:', { productId, userId });

    if (!productId || !userId) {
      return res.status(400).json({ success: false, message: 'Product ID and User ID are required' });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const initialCartLength = user.cart.length;

    // For demo products, search by string productId
    user.cart = user.cart.filter(
      item => item.productId !== productId
    );

    if (user.cart.length === initialCartLength) {
      return res.status(404).json({ success: false, message: 'Product not found in cart' });
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Product removed from cart',
      cart: user.cart,
    });
  } catch (error) {
    console.error('Error removing item from cart:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const addToWishlist = async (req, res) => {
  try {
    const { productId, userId } = req.body;

    const user = await User.findById(userId);
    const product = await Product.findById(productId);

    if (!user || !product) {
      return res.status(404).json({ success: false, message: 'User or Product not found' });
    }

    if (user.wishlist.includes(productId)) {
      return res.status(400).json({ success: false, message: 'Product already in wishlist' });
    }

    user.wishlist.push(productId);
    await user.save();

    res.status(200).json({ success: true, message: 'Product added to wishlist', wishlist: user.wishlist });
  } catch (error) {
    console.error('Error adding to wishlist:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const removeFromWishlist = async (req, res) => {
  try {
    const { productId, userId } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const beforeLength = user.wishlist.length;
    user.wishlist = user.wishlist.filter(id => id.toString() !== productId);

    if (user.wishlist.length === beforeLength) {
      return res.status(404).json({ success: false, message: 'Product not in wishlist' });
    }

    await user.save();
    res.status(200).json({ success: true, message: 'Product removed from wishlist', wishlist: user.wishlist });
  } catch (error) {
    console.error('Error removing from wishlist:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getWishlist = async (req, res) => {
  try {
    const userId = req.body.userId; // Set by auth middleware

    const user = await User.findById(userId).populate({
      path: 'wishlist',
      model: 'Product',
      select: 'name price discountedPrice images brand stock'
    });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({ success: true, wishlist: user.wishlist });
  } catch (error) {
    console.error('Error getting wishlist:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const userId = req.body.userId; // Set by auth middleware

    const user = await User.findById(userId).populate({
      path: 'orders',
      populate: {
        path: 'orders.product',
        model: 'Product',
        select: 'name price images brand',
      },
    });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({
      success: true,
      orders: user.orders,
    });
  } catch (error) {
    console.error('Error getting all orders:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getSingleOrder = async (req, res) => {
  try {
    const orderId = req.params.id;
    const userId = req.body.userId; // Set by auth middleware

    if (!orderId) {
      return res.status(400).json({ success: false, message: 'Order ID is required' });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (!user.orders.includes(orderId)) {
      return res.status(403).json({ success: false, message: 'Order does not belong to this user' });
    }

    const order = await Order.findById(orderId).populate({
      path: 'orders.product',
      model: 'Product',
      select: 'name price images brand',
    });

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error('Error getting single order:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const recalcRating = product => {
  product.numOfReviews = product.reviews.length;
  product.ratings =
    product.numOfReviews === 0
      ? 0
      : product.reviews.reduce((sum, r) => sum + r.rating, 0) /
      product.numOfReviews;
};

const addReview = async (req, res) => {
  try {
    const { userId, rating, comment, productId } = req.body;

    if (!userId || !productId || rating === undefined) {
      return res.status(400).json({ message: 'User ID, Product ID and Rating are required' });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    // prevent duplicate reviews by the same user
    const alreadyReviewed = product.reviews.some(
      r => r.user.toString() === userId
    );
    if (alreadyReviewed)
      return res
        .status(400)
        .json({ message: 'User has already reviewed this product' });

    product.reviews.push({ user: userId, rating, comment });
    recalcRating(product);
    await product.save();

    res.status(201).json({ message: 'Review added', reviews: product.reviews });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateReview = async (req, res) => {
  try {
    const { rating, comment, reviewId, productId } = req.body;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const review = product.reviews.id(reviewId);
    if (!review) return res.status(404).json({ message: 'Review not found' });

    if (rating !== undefined) review.rating = rating;
    if (comment !== undefined) review.comment = comment;
    review.createdAt = new Date(); // optional: refresh timestamp

    recalcRating(product);
    await product.save();

    res.status(200).json({ message: 'Review updated', reviews: product.reviews });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: error.message,
      });
  }
};

const deleteReview = async (req, res) => {
  try {
    const { productId, reviewId } = req.body;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const reviewExists = product.reviews.some(
      (r) => r._id.toString() === reviewId
    );
    if (!reviewExists) {
      return res.status(404).json({ message: 'Review not found' });
    }

    // Remove the review using filter
    product.reviews = product.reviews.filter(
      (r) => r._id.toString() !== reviewId
    );

    // Recalculate ratings and save
    recalcRating(product);
    await product.save();

    res.status(200).json({ message: 'Review deleted', reviews: product.reviews });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllReviews = async (req, res) => {
  try {
    const { productId } = req.params;

    const product = await Product.findById(productId).populate({
      path: 'reviews.user',
      select: 'name email', // Add more fields if needed
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({
      success: true,
      reviews: product.reviews,
      ratings: product.ratings,
      numOfReviews: product.numOfReviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getUserProfile = async (req, res) => {
  try {
    const userId = req.body.userId; // Set by auth middleware

    const user = await User.findById(userId).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({ 
      success: true, 
      user 
    });
  } catch (error) {
    console.error('Get User Profile Error:', error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getCart = async (req, res) => {
  try {
    // Use req.user.id (set by auth middleware) for both GET and POST requests
    const userId = req.user?.id || req.body.userId;

    console.log('=== GET CART DEBUG ===');
    console.log('Auth headers:', req.headers.authorization);
    console.log('req.user:', req.user);
    console.log('req.body.userId:', req.body.userId);
    console.log('Final userId:', userId);

    if (!userId) {
      console.log('ERROR: No userId found');
      return res.status(401).json({ 
        success: false, 
        message: 'User ID not found in request - authentication failed' 
      });
    }

    // For now, since we're using demo products with string IDs, we don't populate
    // In production with real products, you'd use: .populate('cart.productId')
    const user = await User.findById(userId);

    if (!user) {
      console.log('ERROR: User not found in database:', userId);
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    console.log('User found, cart items count:', user.cart.length);

    // Transform cart items to match expected frontend structure
    const cartItems = user.cart.map(item => ({
      _id: item._id,
      productId: {
        _id: item.productId,
        name: item.productName,
        price: item.price,
        discountedPrice: item.discountedPrice || null,
        images: item.image ? [item.image] : [],
        brand: item.brand || 'Unknown',
        stock: 999, // Demo stock value
      },
      quantity: item.quantity
    }));

    console.log('Returning cart items:', cartItems.length);

    res.status(200).json({ 
      success: true, 
      cart: cartItems 
    });
  } catch (error) {
    console.error('Get Cart Error:', error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Add new API for getting categories
const getCategories = async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    res.status(200).json({
      success: true,
      categories: categories.sort()
    });
  } catch (error) {
    console.error('Get Categories Error:', error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Add featured products API
const getFeaturedProducts = async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    
    const featuredProducts = await Product.find({ 
      isFeatured: true 
    })
    .sort({ ratings: -1, createdAt: -1 })
    .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: featuredProducts.length,
      products: featuredProducts
    });
  } catch (error) {
    console.error('Get Featured Products Error:', error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export {
  getAllProducts, updateUserProfile, placeOrder, getSingleProduct, addToCart, updateCartQuantity, removeFromCart,
  addToWishlist, removeFromWishlist, getWishlist, getAllOrders, getSingleOrder,
  addReview, updateReview, deleteReview, getAllReviews, getUserProfile, getCart, getCategories, getFeaturedProducts
};
