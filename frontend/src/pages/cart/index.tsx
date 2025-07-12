import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import * as userApi from "../../lib/user";
import AnimatedTick from "./success";

interface CartItem {
  _id: string;
  productId: {
    _id: string;
    name: string;
    price: number;
    discountedPrice?: number;
    images: string[];
    brand: string;
    stock: number;
  };
  quantity: number;
}

const Cart = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState<string | null>(null);

  const isAuthenticated = () => !!localStorage.getItem("authToken");

  const fetchCartData = async () => {
    if (!isAuthenticated()) {
      setLoading(false);
      return;
    }
    try {
      const response = await userApi.getCart();
      if (response.success) {
        setCartItems(response.cart || []);
      } else {
        throw new Error(response.message || "Failed to fetch cart");
      }
    } catch (error: any) {
      if (
        error.message?.includes("Unauthorized") ||
        error.message?.includes("token")
      ) {
        localStorage.removeItem("authToken");
        toast({
          title: "Session expired",
          description: "Please sign in again to view your cart",
          variant: "destructive",
        });
        navigate("/signin");
      } else {
        toast({
          title: "Error",
          description: error.message || "Failed to load cart",
          variant: "destructive",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCartData();
  }, []);

  const subtotal = cartItems.reduce((sum, item) => {
    const price = item.productId.discountedPrice ?? item.productId.price;
    return sum + price * item.quantity;
  }, 0);
  const TAX_RATE = 0.08;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  const handleUpdateQuantity = async (
    productObjectId: string,
    newQuantity: number
  ) => {
    if (!isAuthenticated()) {
      toast({
        title: "Authentication required",
        description: "Please sign in to update cart items",
        variant: "destructive",
      });
      return;
    }
    if (newQuantity < 1) return;

    setUpdateLoading(productObjectId);
    try {
      const response = await userApi.updateCartQuantity({
        productId: productObjectId,
        quantity: newQuantity,
      });
      if (response.success) {
        await fetchCartData();
        toast({
          title: "Cart updated",
          description: "Item quantity updated successfully",
        });
      } else {
        throw new Error(response.message || "Failed to update quantity");
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to update quantity",
        variant: "destructive",
      });
    } finally {
      setUpdateLoading(null);
    }
  };

  const handleRemoveItem = async (productObjectId: string) => {
    if (!isAuthenticated()) {
      toast({
        title: "Authentication required",
        description: "Please sign in to remove cart items",
        variant: "destructive",
      });
      return;
    }
    setUpdateLoading(productObjectId);
    try {
      const response = await userApi.removeFromCart({
        productId: productObjectId,
      });
      if (response.success) {
        await fetchCartData();
        toast({
          title: "Item removed",
          description: "Item has been removed from your cart",
        });
      } else {
        throw new Error(response.message || "Failed to remove item");
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to remove item",
        variant: "destructive",
      });
    } finally {
      setUpdateLoading(null);
    }
  };

  const handleProceedToCheckout = async () => {
    if (!isAuthenticated()) {
      toast({
        title: "Authentication required",
        description: "Please sign in to proceed with checkout",
        variant: "destructive",
      });
      navigate("/signin");
      return;
    }

    if (cartItems.length === 0) {
      toast({
        title: "Empty cart",
        description: "Add some items to your cart before checkout",
        variant: "destructive",
      });
      return;
    }

    setCheckoutLoading(true);
    try {
      const authToken = localStorage.getItem("authToken");
      const decoded: any = JSON.parse(atob(authToken!.split(".")[1]));
      const userId = decoded.id || decoded._id;

      const orders = cartItems.map(({ productId, quantity }) => ({
        product: productId._id,
        quantity,
      }));

      const shippingInfo = {
        address: "123 Main St",
        street: "Main St",
        city: "Mumbai",
        pincode: "400001",
        state: "MH",
        country: "India",
        phone: "9876543210",
      };

      const paymentInfo = {
        method: "COD",
        status: "paid",
        transactionId: "TXN123456",
      };

      const response = await userApi.placeOrder({
        userId,
        orders,
        shippingInfo,
        paymentInfo,
      });

      if (!response.success) {
        throw new Error(response.message || "Failed to place order");
      }
      toast({
        variant: "default",
        title: "Order placed!",
        description: "Your order has been placed successfully.",
      });
      setShowSuccess(true);
      await fetchCartData();
    } catch (error: any) {
      toast({
        title: "Order failed",
        description: error.message || "Something went wrong.",
        variant: "destructive",
      });
    } finally {
      setCheckoutLoading(false);
    }
  };

  const [showSuccess, setShowSuccess] = useState(false);

  if (showSuccess) {
    return <AnimatedTick onComplete={() => setShowSuccess(false)} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header cartItems={cartItems.length} />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-2 mb-6">
          <Link to="/" className="text-blue-600 hover:underline">
            Home
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-900">Shopping Cart</span>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Shopping Cart ({cartItems.length}{" "}
          {cartItems.length === 1 ? "item" : "items"})
        </h1>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin" />
            <span className="ml-2 text-gray-600">Loading your cart...</span>
          </div>
        ) : !isAuthenticated() ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔐</div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Sign in required
            </h2>
            <p className="text-gray-600 mb-6">
              Please sign in to view your cart
            </p>
            <Link to="/signin">
              <Button className="bg-blue-600 hover:bg-blue-700">Sign In</Button>
            </Link>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-6">Add some items to get started</p>
            <Link to="/">
              <Button className="bg-blue-600 hover:bg-blue-700">
                Continue Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => {
                const product = item.productId;
                const price = product.discountedPrice || product.price;
                const imageUrl = product.images?.[0] || "";
                const isUpdating = updateLoading === product._id;

                return (
                  <div
                    key={item._id}
                    className="bg-white border rounded-lg p-4 flex items-center gap-4"
                  >
                    <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = "none";
                            if (target.nextElementSibling) {
                              target.nextElementSibling.classList.remove(
                                "hidden"
                              );
                            }
                          }}
                        />
                      ) : null}
                      <span className={`text-2xl ${imageUrl ? "hidden" : ""}`}>
                        📦
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        {product.name}
                      </h3>
                      {product.brand && (
                        <p className="text-sm text-gray-600">{product.brand}</p>
                      )}
                      <div className="flex items-center gap-2">
                        <p className="text-xl font-bold text-gray-900">
                          ${price.toFixed(2)}
                        </p>
                        {product.discountedPrice &&
                          product.price !== product.discountedPrice && (
                            <p className="text-sm text-gray-500 line-through">
                              ${product.price.toFixed(2)}
                            </p>
                          )}
                      </div>
                      <p className="text-sm text-gray-600">
                        Stock: {product.stock}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={isUpdating || item.quantity <= 1}
                        onClick={() =>
                          handleUpdateQuantity(product._id, item.quantity - 1)
                        }
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="px-3 py-1 border rounded min-w-[3rem] text-center">
                        {isUpdating ? (
                          <Loader2 className="h-4 w-4 animate-spin mx-auto" />
                        ) : (
                          item.quantity
                        )}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={isUpdating || item.quantity >= product.stock}
                        onClick={() =>
                          handleUpdateQuantity(product._id, item.quantity + 1)
                        }
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={isUpdating}
                      onClick={() => handleRemoveItem(product._id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      {isUpdating ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                );
              })}
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span className="text-green-600">FREE</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (8%):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <hr />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 mb-2"
                onClick={handleProceedToCheckout}
                disabled={checkoutLoading || cartItems.length === 0}
              >
                {checkoutLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Processing...
                  </>
                ) : (
                  "Proceed to Checkout"
                )}
              </Button>
              <Link to="/">
                <Button variant="outline" className="w-full">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
