import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "../layout/Layout";
import LayoutAdmin from "../layout/LayoutAdmin"
import { lazy } from "react";
// import Home from "../pages/Home"
// import LostAndFound from "../pages/LostAndFound";
// import Products from "../pages/Products";
// import About from "../pages/About";
// import Cart from "../pages/Cart";
// import Login from "../pages/Login";
// import PetRegister from "../pages/PetRegister";
// import Register from "../pages/Register";
// import ForgotPassword from "../pages/ForgotPassword";
// import Petinfo from "../pages/Petinfo";

const Home = lazy (() => import ('../pages/public/Home'))
const LostAndFound = lazy (() => import ('../pages/public/LostAndFound'))
const Products = lazy (() => import ('../pages/public/Products'))
const About = lazy (() => import('../pages/public/About'))
const Cart = lazy (() => import('../pages/users/Cart'))
const Login = lazy( ()=> import('../pages/public/Login') )
const PetRegister = lazy( ()=> import('../pages/public/PetRegister') )
const Register = lazy (() => import ('../pages/public/Register'))
const ForgotPassword = lazy( ()=> import('../pages/public/ForgotPassword') )
const Petinfo = lazy( ()=> import('../pages/public/Petinfo') )

const ProductManagement = lazy (() => import ('../pages/Admin/ProductManagement'))


function AppRoutes() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="petregister" element={<PetRegister />} />
            <Route path="lostandfound" element={<LostAndFound />} />
            <Route path="products" element={<Products />} />
            <Route path="about" element={<About />} />
            <Route path="cart" element={<Cart />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="forgotpassword" element={<ForgotPassword />} />
            <Route path="petinfo" element={<Petinfo />} />
          </Route>
        </Routes>

        <Routes>
          <Route path="/admin" element={<LayoutAdmin />}>
            <Route path="productmanagement" element={<ProductManagement/>} />
          </Route>
        </Routes>

      </BrowserRouter>
    </>
  );
}
export default AppRoutes;
