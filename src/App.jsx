import {
  createBrowserRouter,
  RouterProvider,
  Route,
  createRoutesFromElements,
} from "react-router-dom";
import React, { useEffect } from "react";
import RootLayout from "./RootLayout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import MyAccount from "./pages/MyAccount";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Error from "./pages/Error";
import { useDispatch } from "react-redux";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { app } from "./Firebase/firebase.config";
import { setUser } from "./Redux/Slices/auth.slice";

const auth = getAuth(app)

let router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      <Route path="/" element={<Home/>}/>
      <Route path="/shop" element={<Shop/>}/>
      <Route path="/about-us" element={<About/>}/>
      <Route path="/contacts" element={<Contact/>}/>
      <Route path="/journal" element={<Products/>}/>
      <Route path="/my-account" element={<MyAccount/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/signup" element={<SignUp/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/checkout" element={<Checkout/>}/>
      <Route path="*" element={<Error/>}/>
    </Route>
  )
);

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if(currentUser.email){
        dispatch(setUser(currentUser));
      }else{
        dispatch(setUser(null))
      }
    })

    return () => unsubscribe()
  }, [dispatch]);

  return <RouterProvider router={router} />;
};

export default App;
