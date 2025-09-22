import React from "react";
import './tailwind.css'
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

const Item = () => {
  return (
    <>
      {/* Flower Cards Section */}
      <div className="container mx-auto p-10">
        <h1 className="text-3xl font-bold text-center mb-8">More Collection</h1>

        {/* Grid Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {/* Card 1 */}
          <div className="border rounded-xl shadow-lg p-5 flex flex-col items-center bg-amber-50 hover:shadow-2xl transition">
            <h2 className="text-xl font-bold text-red-500 mb-2">🌹 Rose</h2>
            <p className="text-gray-600 text-center">
              The rose is a symbol of love and beauty. It comes in many colors and is widely used in bouquets.
            </p>
          </div>

          {/* Card 2 */}
          <div className="border rounded-xl shadow-lg p-5 flex flex-col items-center bg-amber-50 hover:shadow-2xl transition">
            <h2 className="text-xl font-bold text-purple-600 mb-2">🌸 Lily</h2>
            <p className="text-gray-600 text-center">
              Lilies are elegant flowers that symbolize purity and refined beauty. They are often used in decorations.
            </p>
          </div>

          {/* Card 3 */}
          <div className="border rounded-xl shadow-lg p-5 flex flex-col items-center bg-amber-50 hover:shadow-2xl transition">
            <h2 className="text-xl font-bold text-yellow-600 mb-2">🌷 Tulip</h2>
            <p className="text-gray-600 text-center">
              Tulips are vibrant spring flowers that represent happiness and charm, found in many bright colors.
            </p>
          </div>

        </div>
      </div>

      {/* Footer Section */}
     <footer className="bg-amber-200 text-gray-800 py-8 mt-10">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand / About */}
          <div>
            <h2 className="text-2xl font-bold mb-3">🌸 Flower Shop</h2>
            <p className="text-gray-700">
              Your one-stop destination for beautiful and fresh flowers. 
              We bring nature closer to you.
            </p>
          </div>

          {/* Links */}
          <div>
            <h2 className="text-xl font-semibold mb-3">Quick Links</h2>
            <ul className="space-y-2 text-gray-700">
              <li className="hover:text-pink-600 cursor-pointer">Home</li>
              <li className="hover:text-pink-600 cursor-pointer">About</li>
              <li className="hover:text-pink-600 cursor-pointer">Services</li>
              <li className="hover:text-pink-600 cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* Social Icons */}
          <div>
            <h2 className="text-xl font-semibold mb-3">Follow Us</h2>
            <div className="flex gap-5 text-2xl">
              <FaFacebook className="cursor-pointer hover:text-blue-600" />
              <FaInstagram className="cursor-pointer hover:text-pink-600" />
              <FaYoutube className="cursor-pointer hover:text-red-600" />
            </div>
          </div>
        </div>

        {/* Bottom line */}
        <div className="text-center text-gray-700 mt-8 border-t border-gray-400 pt-4">
          © {new Date().getFullYear()} Flower Shop. All rights reserved.
        </div>
      </footer>
    </>
  );
};

export default Item;