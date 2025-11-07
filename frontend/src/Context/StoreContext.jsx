import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const url = "http://localhost:4000";

  const [cartItem, setCartItem] = useState({});
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [food_list, setFoodList] = useState([]);

  // ✅ Add item to cart
  const addToCart = async (itemId) => {
    setCartItem((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));

    if (token) {
      try {
        await axios.post(`${url}/api/cart/add`, { itemId }, { headers: { token } });
      } catch (error) {
        console.error("Error adding to cart:", error);
      }
    }
  };

  // ✅ Remove item from cart
  const removeFromCart = async (itemId) => {
    setCartItem((prev) => ({
      ...prev,
      [itemId]: Math.max((prev[itemId] || 1) - 1, 0),
    }));

    if (token) {
      try {
        await axios.post(`${url}/api/cart/remove`, { itemId }, { headers: { token } });
      } catch (error) {
        console.error("Error removing from cart:", error);
      }
    }
  };

  // ✅ Get total cart price (always returns a number)
  const getCartTotal = () => {
    let total = 0;
    if (!food_list || food_list.length === 0) return 0;

    for (const id in cartItem) {
      const itemInfo = food_list.find(
        (product) => product._id?.toString() === id.toString()
      );
      const price = parseFloat(itemInfo?.price) || 0;
      total += price * (cartItem[id] || 0);
    }

    return Number(total.toFixed(2));
  };

  // ✅ Fetch all food items
  const fetchFoodList = async () => {
    try {
      const response = await axios.get(`${url}/api/food/list`);
      setFoodList(response.data.foodItem || []);
    } catch (error) {
      console.error("Error fetching food list:", error);
    }
  };

  // ✅ Fetch user's cart (from backend)
  const fetchCartData = async (token) => {
    try {
      const response = await axios.get(`${url}/api/cart/get`, {
        headers: { token },
      });
      if (response.data.success) {
        setCartItem(response.data.cart || {});
      }
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  useEffect(() => {
    fetchFoodList();
    if (token) fetchCartData(token);
  }, [token]);

  const contextValue = {
    url,
    cartItem,
    setCartItem,
    addToCart,
    removeFromCart,
    food_list,
    getCartTotal,
    token,
    setToken,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
