import React from "react";
import{BrowserRouter, Routes, Route} from "react-router-dom";
import Header from "./components/Header/Header.jsx";
import Footer from "./components/Header/Footer/Footer.jsx";
import Home from "./pages/Home.jsx";
import Myroutes from "./Myroutes.jsx";
import Layout from "./Layout.jsx";
// import "./css/index.css";
// import Product from "./pages/Product.jsx";
// import Cartpage from "./pages/cartpage.jsx";
// import Register from "./pages/Register.jsx";
// import Login from "./pages/Login.jsx";  
import productlist from "./components/ProductList.jsx";

const App = ()=> {
  return(
    <>
    <Myroutes/>
</>


  );
};
export default App;
