import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },

    orders: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
                required: true,
            },
            quantity: {
                type: Number,
                required: true,
                default: 1,
            },
        }
    ],

    shippingInfo: {
        street: { type: String, required: true },
        city: { type: String, required: true },
        state: { type: String, required: true },
        country: { type: String, required: true },
        pincode: { type: String, required: true },
        phone: { type: String, required: true },
    },

    paymentInfo: {
        method: { type: String, required: true }, // e.g., 'COD', 'Stripe', 'PayPal'
        status: { type: String, default: 'pending' },
        paidAt: { type: Date },
    },

    itemsPrice: {
        type: Number,
        required: true,
    },

    taxPrice: {
        type: Number,
        required: true,
        default: 0.0,
    },

    shippingPrice: {
        type: Number,
        required: true,
        default: 50.0,
    },

    totalPrice: {
        type: Number,
        required: true,
        default: 0.0,
    },

    orderStatus: {
        type: String,
        enum: ['Processing', 'Shipped', 'Delivered', 'Cancelled'],
        default: 'Processing',
    },

    deliveredAt: Date,

    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const Order = mongoose.model('Order', orderSchema);

export default Order;
