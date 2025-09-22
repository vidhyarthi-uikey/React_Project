import React from "react";
import './tailwind.css'
const Card=({img, prise,titel, about })=>{
    return(

      <>
      
      <div className="container mx-auto p-5">
      <div className="border  rounded-xl shadow-lg p-5 flex flex-col items-center hover:bg-amber-50 transition ">
    <img src={img} alt="" className="w-32 h-32 object-cover rounded-full mb-4" />
    <h2 className="text-xl font-bold text-gray-800">{prise}</h2>
    <h3 className="text-lg font-semibold text-gray-700">{titel}</h3>
    <p className="text-sm text-gray-600 text-center">{about}</p>
    <button className="m-10 w-25 px-4 py-2 bg-amber-200 text-white rounded-lg hover:bg-amber-300 transition">
        Click
    </button>
    </div>
    </div>
      </>

    )



}
export default Card