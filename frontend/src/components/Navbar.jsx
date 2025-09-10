import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ user }) => {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        {/* Logo and Brand Name */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/pinboard.svg"
            alt="PinBoard Logo"
            className="h-6"
          />
          <span className="text-xl font-bold text-gray-800">PinBoard</span>
        </Link>
        
        {/* Navigation Links and User Profile */}
        <div className="flex items-center gap-4 md:gap-6">
          {/* "Home" link is now always visible */}
          <Link
            to="/"
            className="text-gray-700 font-medium hover:text-gray-900"
          >
            Home
          </Link>
          {/* "Create" link is now always visible */}
          <Link
            to="/create"
            className="text-gray-700 font-medium hover:text-gray-900"
          >
            Create
          </Link>
          {/* User Icon remains visible */}
          <Link to="/account" className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-xl font-semibold text-gray-700">
              {user && user.name ? user.name.slice(0, 1).toUpperCase() : "U"}
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
