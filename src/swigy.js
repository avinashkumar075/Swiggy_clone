 import React from "react";
 import ReactDOM from "react-dom/client";
import Home from "./components/Home";
import Restaurent from "./components/Restaurent";
import RestaurentMenu from "./components/RestaurentMenu";
import { BrowserRouter, Route, Routes } from "react-router-dom";


 function Swigy() {

    return (
         <>
         <BrowserRouter>
         <Routes>
            <Route path="/" element={<Home></Home>}></Route>
            <Route path="/restaurent" element={<Restaurent></Restaurent>}></Route>
            <Route path="/city/delhi/:id" element={<RestaurentMenu></RestaurentMenu>}></Route>





         </Routes>

         
         
         
         
         </BrowserRouter>
       
         
        </>

    )
 }



 ReactDOM.createRoot(document.getElementById("root")).render(<Swigy></Swigy> );