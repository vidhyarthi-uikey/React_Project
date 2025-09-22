import React from "react";

import {Routes, Route, Link} from "react-router-dom";
import About from "./About"
const Routing=()=>{
   return(
     <>
       <header>
         <nav>
           <ul>
            <li>< Link to="/"/>About</li>
            <li>< Link to="/Servise"/>Servise</li>
           </ul>

         </nav>
          <Routes>
            <Route path="/"/>

          </Routes>

       </header>

     </>

   )

}