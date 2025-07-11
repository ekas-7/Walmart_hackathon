import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },

  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false,
  },

  phone: {
    type: String,
  },

  address: {
    street: { type: String },
    city: { type: String },
    state: { type: String },
    country: { type: String },
    pincode: { type: String },
  },

  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },

  cart: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId, // Using String for demo product IDs
        required: true,
      },
      productName: {
        type: String,
        required: true,
      },
      price: {
        type: Number,
        required: true,
      },
      discountedPrice: {
        type: Number,
      },
      quantity: {
        type: Number,
        default: 1,
        min: 1,
      },
      total: {
        type: Number,
        required: true,
      },
      image: {
        type: String,
      },
      brand: {
        type: String,
      },
      category: {
        type: String,
      },
      addedAt: {
        type: Date,
        default: Date.now,
      }
    }
  ],

  wishlist: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
    }
  ],

  orders: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
    }
  ],

  createdAt: {
    type: Date,
    default: Date.now,
  },

  isBlocked: {
    type: Boolean,
    default: false,
  },
});

const User = mongoose.model('User', userSchema);

export default User;
