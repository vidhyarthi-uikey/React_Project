import { Link, Routes, Route } from "react-router-dom";
// import { FaYoutube, FaFacebook, FaInstagram } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";

const App = () => {
  return (
    <>
      {/* Navbar */}
      <header className="bg-amber-200 p-4 flex justify-between">
        <h1 className="font-bold text-2xl ">LOTUS</h1>
        <ul className="flex gap-6 mr-90">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
        <div className="border flex p-1 justify-center items-center"> 
        <button>Add to cart</button>
        <FaCartShopping />
        </div>
        {/* <div className="flex gap-4 text-2xl">
          <FaYoutube className=""/>
          <FaFacebook className=""/>
          <FaInstagram className="" />
        </div> */}
      </header>

      {/* Page Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
};

export default App;