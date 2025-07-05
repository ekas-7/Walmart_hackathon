import Product from '../models/ProductModel.js';
import User from '../models/UserModel.js';
import bcrypt from 'bcryptjs';
import Order from '../models/OrderModel.js';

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

const get = async (req, res) => {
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
    res.status(500).json({ message: 'Order placement failed', error: error.message });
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
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

const addToCart = async (req, res) => {
  try {
    const { productId, quantity,userId } = req.body;

    const user = await User.findById(userId);
    const product = await Product.findById(productId);

    if (!user || !product) {
      return res.status(404).json({ success: false, message: 'User or Product not found' });
    }

    const cartItemIndex = user.cart.findIndex(item => item.productId.toString() === productId);

    if (cartItemIndex > -1) {
      // Product already in cart – update quantity
      user.cart[cartItemIndex].quantity += quantity || 1;
    } else {
      // Product not in cart – push new item
      user.cart.push({ productId, quantity: quantity || 1 });
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Product added to cart',
      cart: user.cart,
    });
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const updateCartQuantity = async (req, res) => {
  try {
    const { productId, quantity,userId } = req.body;

    if (!productId || !userId) {
      return res.status(400).json({ success: false, message: 'Product ID and User ID are required' });
    }

    if (quantity < 1) {
      return res.status(400).json({ success: false, message: 'Quantity must be at least 1' });
    }

    const user = await User.findById(userId);
    const product = await Product.findById(productId);

    if (!user || !product) {
      return res.status(404).json({ success: false, message: 'User or Product not found' });
    }

    const cartItem = user.cart.find(item => item.productId.toString() === productId);

    if (!cartItem) {
      return res.status(404).json({ success: false, message: 'Product not in cart' });
    }

    cartItem.quantity = quantity;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Cart updated successfully',
      cart: user.cart,
    });
  } catch (error) {
    console.error('Error updating cart quantity:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { productId,userId } = req.body;

    if (!productId || !userId) {
      return res.status(400).json({ success: false, message: 'Product ID and User ID are required' });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const initialCartLength = user.cart.length;

    user.cart = user.cart.filter(
      item => item.productId.toString() !== productId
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
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const addToWishlist = async (req, res) => {
  try {
    const { productId,userId } = req.body;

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
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const removeFromWishlist = async (req, res) => {
  try {
    const { productId,userId } = req.body;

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
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getWishlist = async (req, res) => {
  try {
    const {userId} = req.body;

    if (!userId) {
      return res.status(400).json({ success: false, message: 'User ID is required' });
    }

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
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const userId = req.body.userId;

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
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getSingleOrder = async (req, res) => {
  try {
    const orderId = req.params.id;
    const { userId} = req.body;

    if (!userId || !orderId) {
      return res.status(400).json({ success: false, message: 'User ID and Order ID are required' });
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
    res.status(500).json({ success: false, message: 'Server error' });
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
    const { userId, rating, comment,productId } = req.body;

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
  } catch (err) {
    res.status(500).json({ message: 'Failed to add review', error: err.message });
  }
};

const updateReview = async (req, res) => {
  try {
    const { rating, comment,reviewId,productId } = req.body;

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
  } catch (err) {
    res
      .status(500)
      .json({ message: 'Failed to update review', error: err.message });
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
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete review', error: err.message });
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
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch reviews', error: err.message });
  }
};


export { getAllProducts,updateUserProfile,placeOrder,getSingleProduct,addToCart,updateCartQuantity,removeFromCart,
  addToWishlist, removeFromWishlist, getWishlist,getAllOrders, getSingleOrder,
  addReview, updateReview, deleteReview, getAllReviews
 };
