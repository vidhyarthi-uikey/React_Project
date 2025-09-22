import React from "react";
import Props from "./Props";
import Footer from "./Footer";
import banner from "./assets/banner.webp";

const Home = () => {
  return (
    <div>
    
      <div className="bg-[url('./assets/banner.webp')] h-screen bg-cover flex items-center justify-end">
        <div className="mr-50 mb-40">
          <h1 className="text-4xl font-bold">Welcome to LOTUS </h1>
          <p className="mt-4">Beautiful flowers collection for you.</p>
          <button className="mt-4 px-4 py-2 bg-amber-200 rounded-lg hover:bg-amber-300">Get it</button>
        </div>
      </div>

      
      <h1 className="text-3xl font-bold text-center mt-10">Flower Collection</h1>
      <Props />
      <h1 className="text-3xl font-bold text-center mt-5">Flower Options</h1>
    
    <div className="flex justify-around mt-10">
      <div className="border w-80 rounded-xl shadow-lg p-5 flex flex-col items-center bg-pink-50 hover:shadow-2xl transition">
          <h2 className="text-xl font-bold text-red-500 mb-2">🌹 Rose</h2>
          <p className="text-gray-600 text-center">
            The rose is a symbol of love and beauty. It comes in many colors and is widely used in bouquets.
          </p>
        </div>

        <div className="border w-80 rounded-xl shadow-lg p-5 flex flex-col items-center bg-purple-50 hover:shadow-2xl transition">
          <h2 className="text-xl font-bold text-purple-600 mb-2">🌸 Lily</h2>
          <p className="text-gray-600 text-center">
            Lilies are elegant flowers that symbolize purity and refined beauty. They are often used in decorations.
          </p>
        </div>

        <div className="border w-80 rounded-xl shadow-lg p-5 flex flex-col items-center bg-yellow-50 hover:shadow-2xl transition">
          <h2 className="text-xl font-bold text-yellow-600 mb-2">🌷 Tulip</h2>
          <p className="text-gray-600 text-center">
            Tulips are vibrant spring flowers that represent happiness and charm, found in many bright colors.
          </p>
        </div>
    </div>
      <Footer />
    </div>
  );
};

export default Home;