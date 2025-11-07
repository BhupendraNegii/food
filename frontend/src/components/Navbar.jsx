import React, { useContext, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { StoreContext } from "../Context/StoreContext";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const { getCartTotal, cartItem, token } = useContext(StoreContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // ✅ Count total items in the cart
  const getCartItemCount = () => {
    let count = 0;
    for (const id in cartItem) {
      if (cartItem[id] > 0) count += cartItem[id];
    }
    return count;
  };

  // ✅ Toggle mobile menu
  const toggleMenu = () => setMenuOpen((prev) => !prev);

  // ✅ Safe total (always numeric, avoids .toFixed() crash)
  const totalPrice = Number(getCartTotal ? getCartTotal() : 0) || 0;

  return (
    <nav className="flex justify-between items-center bg-orange-500 text-white px-6 py-3 shadow-md relative">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-bold">
          <Link to="/">🍔 Food Delivery</Link>
        </h1>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-6 items-center">
        <Link
          to="/"
          className={`hover:underline ${
            location.pathname === "/" ? "underline font-semibold" : ""
          }`}
        >
          Home
        </Link>

        <Link
          to="/menu"
          className={`hover:underline ${
            location.pathname === "/menu" ? "underline font-semibold" : ""
          }`}
        >
          Menu
        </Link>

        <Link
          to="/myorders"
          className={`hover:underline ${
            location.pathname === "/myorders" ? "underline font-semibold" : ""
          }`}
        >
          My Orders
        </Link>

        {/* ✅ Cart icon with item count */}
        <div className="relative">
          <Link to="/cart" className="flex items-center gap-2">
            <FaShoppingCart size={22} />
            {getCartItemCount() > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-1">
                {getCartItemCount()}
              </span>
            )}
          </Link>
        </div>

        {/* ✅ Total Price */}
        <p className="ml-4 font-semibold">₹{totalPrice.toFixed(2)}</p>

        {/* ✅ Auth Links */}
        {token ? (
          <button
            className="ml-4 bg-white text-orange-600 px-3 py-1 rounded-md font-medium hover:bg-gray-100"
            onClick={() => {
              localStorage.removeItem("token");
              window.location.reload();
            }}
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="ml-4 bg-white text-orange-600 px-3 py-1 rounded-md font-medium hover:bg-gray-100"
          >
            Login
          </Link>
        )}
      </div>

      {/* Mobile Menu Icon */}
      <div className="md:hidden cursor-pointer" onClick={toggleMenu}>
        {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="absolute top-14 right-4 bg-white text-orange-600 shadow-lg p-4 rounded-md flex flex-col gap-3 z-50">
          <Link to="/" onClick={toggleMenu}>
            Home
          </Link>
          <Link to="/menu" onClick={toggleMenu}>
            Menu
          </Link>
          <Link to="/myorders" onClick={toggleMenu}>
            My Orders
          </Link>
          <Link to="/cart" onClick={toggleMenu}>
            Cart ({getCartItemCount()})
          </Link>

          {/* ✅ Safe total for mobile */}
          <p>Total: ₹{totalPrice.toFixed(2)}</p>

          {token ? (
            <button
              className="bg-orange-500 text-white px-3 py-1 rounded-md font-medium"
              onClick={() => {
                localStorage.removeItem("token");
                window.location.reload();
              }}
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="bg-orange-500 text-white px-3 py-1 rounded-md font-medium text-center"
              onClick={toggleMenu}
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
