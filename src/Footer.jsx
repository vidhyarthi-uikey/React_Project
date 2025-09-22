import React from "react";

const Footer = () => {
  return (
    <footer className="bg-amber-200 text-center p-5 mt-10 flex justify-around items-center">
     <div>
      <h1>FOOTER</h1>
      <p>Colorfull flower for gifts <br />
      and decoration
      </p>
     </div>
     <div>
      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Servise</li>
        <li>Contact</li>
        <li>Product Type</li>
        <li>Offers</li>
        <li>More</li>
      </ul>
      <p>© 2025 Lotus Flowers. All rights reserved.</p>
      </div>

      <div className="flex justify-around">

        <div className="flex flex-col items-center gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="border p-2 rounded w-80"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border p-2 rounded w-80"
        />
        <textarea
          placeholder="Your Message"
          className="border p-2 rounded w-80 h-32"
        />
        <button className="bg-amber-200 px-6 py-2 rounded hover:bg-amber-300">
          Send
        </button>
      </div>
      </div>
    </footer>
  );
};

export default Footer;