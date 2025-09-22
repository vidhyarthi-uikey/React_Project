import React from "react";
import banner from "./assets/banner.webp";

const Contact = () => {
  return (
    <>
     <div className=" h-screen bg-cover flex items-center justify-end"
             style={{ backgroundImage: `url(${banner})` }}>
            <div className="container mx-auto p-10 ml-90">
      <h1 className="text-3xl font-bold text-center mb-6">Contact Us</h1>
      <p className="text-gray-700 text-center mb-6">
        Have questions or need assistance? Reach out to us!
      </p>

      <div className="flex flex-col items-center justify-end  gap-4">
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
           </div>

    
    </>
  );
};

export default Contact;