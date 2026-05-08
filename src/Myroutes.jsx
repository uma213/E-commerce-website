import { Routes, Route } from "react-router-dom";
import Cartpage from "./pages/cartpage";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Layout from "./Layout";
function Myroutes() {
  return (
    <Routes>

        <Route path="/" element={<Layout />} >
        <Route index element={<Home/>} />
        <Route path="/product" element={<Product/>} />
        <Route path="/cartpage" element={<Cartpage/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/login" element={<Login/>} />
        </Route>
            
    </Routes>
  );
}
export default Myroutes;