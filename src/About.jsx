import React from "react";
import banner from "./assets/banner.webp";
import img1 from "./assets/grid1.webp";
import img2 from "./assets/grid2.jpg";
import img3 from "./assets/grid3.jpg";
import img4 from "./assets/grid4.jpg";
import img5 from "./assets/grid5.webp";
import img6 from "./assets/grid6.jpg";
const About = () => {
  return (
    <>
   <div
        className=" h-screen bg-cover flex items-center justify-end"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <div className="mr-40 mb-36">
        <h1 className="text-black text-4xl font-bold mb-10 h-full">
          About Us
        </h1>
        <p className="">Welcome to LOTUS! We provide the most beautiful flowers for all occasions. <br />
          Our collection includes roses, lilies, tulips, and many more. <br /> We focus on
          quality, freshness, and customer satisfaction. <br /> Explore our collection
          and find the perfect flower for your loved ones.</p>
          </div>
      </div>

      {/* Page Content */}
      <div className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 m-40 justify-center">
        <div
          className="h-48 rounded-xl shadow-lg bg-cover bg-center hover:scale-105 transition"
          style={{ backgroundImage: `url(${img1})` }}
        ></div>

        {/* Box 2 */}
        <div
          className="h-48 rounded-xl shadow-lg bg-cover bg-center hover:scale-105 transition"
          style={{ backgroundImage: `url(${img2})` }}
        ></div>

        {/* Box 3 */}
        <div
          className="h-48 rounded-xl shadow-lg bg-cover bg-center hover:scale-105 transition"
          style={{ backgroundImage: `url(${img3})` }}
        ></div>

        {/* Box 4 */}
        <div
          className="h-48 rounded-xl shadow-lg bg-cover bg-center hover:scale-105 transition"
          style={{ backgroundImage: `url(${img4})` }}
        ></div>

        {/* Box 5 */}
        <div
          className="h-48 rounded-xl shadow-lg bg-cover bg-center hover:scale-105 transition"
          style={{ backgroundImage: `url(${img5})` }}
        ></div>

        {/* Box 6 */}
        <div
          className="h-48 rounded-xl shadow-lg bg-cover bg-center hover:scale-105 transition"
          style={{ backgroundImage: `url(${img6})` }}
        ></div>
      </div>
       

      {/* Footer */}
      <footer className="bg-amber-200 py-6 mt-10">
        <div className="container mx-auto text-center">
          <p className="text-gray-700">© 2025 LOTUS. All rights reserved.</p>
          <p className="text-gray-600 text-sm">Made with using React & Tailwind CSS</p>
        </div>
      </footer>
      </>
  );
};

export default About;