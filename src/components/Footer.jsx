import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { FaPhone } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-gray-700 pb-8">
        {/* Company Info */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">E-Cart</h2>
          <p className="text-sm">
            Your one-stop shop for the best deals on electronics, fashion,
            home essentials, and more. Shop smart, shop E-Cart!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/wishlist" className="hover:text-white">Wishlist</a></li>
            <li><a href="/cart" className="hover:text-white">Cart</a></li>
            <li><a href="/products" className="hover:text-white">Shop</a></li>
            <li><a href="/contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/faq" className="hover:text-white">FAQ</a></li>
            <li><a href="/shipping" className="hover:text-white">Shipping Policy</a></li>
            <li><a href="/returns" className="hover:text-white">Return Policy</a></li>
            <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
          <p className="flex items-center text-sm mb-2">
            <IoMdMail className="text-blue-400 text-lg mr-2" />
            support@ecart.com
          </p>
          <p className="flex items-center text-sm mb-2">
            <FaPhone className="text-green-400 text-lg mr-2" />
            +91 98765 43210
          </p>

          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-blue-500"><FaFacebookF /></a>
            <a href="#" className="hover:text-pink-500"><FaInstagram /></a>
            <a href="#" className="hover:text-sky-400"><FaTwitter /></a>
            <a href="#" className="hover:text-blue-600"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center mt-6 text-sm text-gray-500">
        <p>© {new Date().getFullYear()} E-Cart. All rights reserved.</p>
        <p className="mt-1">Designed & built with ❤️ using React & Tailwind CSS</p>
      </div>
    </footer>
  );
};

export default Footer;
