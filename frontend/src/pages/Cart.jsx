import React, { useContext } from "react";
import { StoreContext } from "../Context/StoreContext";

const Cart = () => {
  const { cartItem, food_list, removeFromCart, getCartTotal, url } = useContext(StoreContext);

  // ✅ If data not loaded yet
  if (!food_list || food_list.length === 0) {
    return <p className="text-center text-gray-500 mt-10">Loading your cart...</p>;
  }

  // ✅ Filter out valid cart items
  const cartItems = Object.entries(cartItem || {}).filter(([id, quantity]) => quantity > 0);

  if (cartItems.length === 0) {
    return <p className="text-center text-gray-500 mt-10">Your cart is empty 🛒</p>;
  }

  return (
    <div className="cart-container mx-auto p-5 max-w-3xl">
      <h1 className="text-2xl font-bold mb-4 text-center">Your Cart</h1>

      {/* 🧾 Cart List */}
      <div className="space-y-4">
        {cartItems.map(([id, quantity]) => {
          const itemInfo = food_list.find(
            (product) => product._id?.toString() === id.toString()
          );

          if (!itemInfo) {
            return (
              <div
                key={id}
                className="flex justify-between items-center p-3 border rounded text-gray-400 italic"
              >
                <p>Item not available (removed from menu)</p>
                <button
                  onClick={() => removeFromCart(id)}
                  className="text-red-500 font-semibold"
                >
                  Remove
                </button>
              </div>
            );
          }

          const itemPrice = Number(itemInfo.price) || 0;
          const itemTotal = (itemPrice * quantity).toFixed(2);

          return (
            <div
              key={id}
              className="flex justify-between items-center p-3 border rounded hover:shadow-md transition"
            >
              <div className="flex items-center gap-4">
                <img
                  src={`${url}/images/${itemInfo.image}`}
                  alt={itemInfo.name}
                  className="w-16 h-16 rounded object-cover"
                />
                <div>
                  <p className="font-semibold text-lg">{itemInfo.name}</p>
                  <p className="text-sm text-gray-500">
                    {itemInfo.description || "No description"}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-end">
                <p className="font-semibold">₹{itemPrice.toFixed(2)} × {quantity}</p>
                <p className="text-sm text-gray-600">Subtotal: ₹{itemTotal}</p>
                <button
                  onClick={() => removeFromCart(id)}
                  className="text-red-500 font-semibold hover:underline mt-1"
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 💰 Cart Total */}
      <div className="text-right mt-6 border-t pt-4">
        <h2 className="text-xl font-semibold">
          Total: ₹{getCartTotal().toFixed(2)}
        </h2>
        <button className="mt-3 bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
