import React from "react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { searchProduct } from "../redux/slices/productSlice";

const Header = ({ insideHome }) => {
  const dispatch = useDispatch()
  const userWishlist = useSelector((state) => state.wishlistReducer);
  const userCart = useSelector((state) => state.cartReducer);

  return (
    <header className="bg-white shadow-md py-3 px-6 flex justify-between items-center fixed w-full top-0 z-50">
      {/* Left Section - Logo + Name */}
      <div className="flex items-center space-x-3">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
          alt="Logo"
          className="w-10 h-10"
        />
        <h1 className="text-2xl font-bold text-gray-800">E-Cart</h1>
      </div>

      {/* Middle Section - Search Bar */}
      <div className="flex-grow mx-6 hidden md:flex">
        {insideHome && (
          <>
            <input
            onChange={e=>dispatch(searchProduct(e.target.value.toLowerCase()))}
              type="text"
              placeholder="Search for products..."
              className="w-full border border-gray-300 rounded-l-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            
          </>
        )}
      </div>

      {/* Right Section - Wishlist + Cart */}
      <div className="flex items-center space-x-6">
        {/* Wishlist */}
        <div className="relative cursor-pointer">
          <Link to="/wishlist" title="View Wishlist">
            <FaHeart className="text-2xl text-gray-600 hover:text-red-500" />
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-semibold rounded-full px-1.5">
              {userWishlist?.length || 0}
            </span>
          </Link>
        </div>

        {/* Cart */}
        <div className="relative cursor-pointer">
          <Link to="/cart" title="View Cart">
            <FaShoppingCart className="text-2xl text-gray-600 hover:text-blue-600" />
            <span className="absolute -top-2 -right-3 bg-blue-600 text-white text-xs font-semibold rounded-full px-1.5">
              {userCart?.length || 0}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
