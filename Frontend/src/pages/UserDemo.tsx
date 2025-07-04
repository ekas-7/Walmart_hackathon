import React, { useState } from 'react';
import * as userApi from '../lib/user';

export default function UserDemo() {
  const [result, setResult] = useState<any>(null);
  const [input, setInput] = useState({ id: '', data: '' });

  const handleApi = async (fn: Function, ...args: any[]) => {
    setResult('Loading...');
    try {
      const res = await fn(...args);
      setResult(res);
    } catch (e) {
      setResult(e?.toString() || 'Error');
    }
  };

  return (
    <div className="p-4 space-y-4 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">User API Demo</h1>
      <div className="space-y-2">
        <button className="btn" onClick={() => handleApi(userApi.getAllProducts)}>Get All Products</button>
        <input placeholder="Product ID" value={input.id} onChange={e => setInput(i => ({ ...i, id: e.target.value }))} className="border p-1 mx-2" />
        <button className="btn" onClick={() => handleApi(userApi.getSingleProduct, input.id)}>Get Single Product</button>
        <button className="btn" onClick={() => handleApi(userApi.updateUserProfile, { name: 'Test User' })}>Update Profile</button>
        <button className="btn" onClick={() => handleApi(userApi.addToCart, { productId: input.id, quantity: 1 })}>Add To Cart</button>
        <button className="btn" onClick={() => handleApi(userApi.updateCartQuantity, { productId: input.id, quantity: 2 })}>Update Cart Quantity</button>
        <button className="btn" onClick={() => handleApi(userApi.removeFromCart, { productId: input.id })}>Remove From Cart</button>
        <button className="btn" onClick={() => handleApi(userApi.addToWishlist, { productId: input.id })}>Add To Wishlist</button>
        <button className="btn" onClick={() => handleApi(userApi.removeFromWishlist, { productId: input.id })}>Remove From Wishlist</button>
        <button className="btn" onClick={() => handleApi(userApi.getWishlist)}>Get Wishlist</button>
        <button className="btn" onClick={() => handleApi(userApi.placeOrder, { items: [{ productId: input.id, quantity: 1 }] })}>Place Order</button>
        <button className="btn" onClick={() => handleApi(userApi.getAllOrders)}>Get All Orders</button>
        <button className="btn" onClick={() => handleApi(userApi.getSingleOrder, input.id)}>Get Single Order</button>
        <button className="btn" onClick={() => handleApi(userApi.addReview, { productId: input.id, rating: 5, comment: 'Great!' })}>Add Review</button>
        <button className="btn" onClick={() => handleApi(userApi.updateReview, { reviewId: input.id, rating: 4, comment: 'Updated!' })}>Update Review</button>
        <button className="btn" onClick={() => handleApi(userApi.deleteReview, { reviewId: input.id })}>Delete Review</button>
        <button className="btn" onClick={() => handleApi(userApi.getAllReviews, input.id)}>Get All Reviews (by Product ID)</button>
      </div>
      <pre className="bg-gray-100 p-2 mt-4 overflow-x-auto text-xs">{JSON.stringify(result, null, 2)}</pre>
    </div>
  );
}
