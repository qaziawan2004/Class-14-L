import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import "./App.css";

import Header from "./Components1/UI/Header";
import Footer from "./Components1/UI/Footer";
import Users from "./Components1/UI/Users";
import Product from "./pages/Product";
import Cart from "./pages/Cart";

import Login from "./Components1/auth/Login";
import Signup from "./Components1/auth/Signup";

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);

  const openLogin = () => {
    setIsSignupOpen(false);
    setIsLoginOpen(true);
  };

  const openSignup = () => {
    setIsLoginOpen(false);
    setIsSignupOpen(true);
  };

  return (
    <>
      <Header onLoginClick={openLogin} onSignupClick={openSignup} />

      {isLoginOpen && (
        <Login
          onClose={() => setIsLoginOpen(false)}
          onSwitchToSignup={openSignup}
        />
      )}

      {isSignupOpen && (
        <Signup
          onClose={() => setIsSignupOpen(false)}
          onSwitchToLogin={openLogin}
        />
      )}

      
      <Routes>
        <Route path="/product" element={<Users />} />
        <Route path="/product/:id" element={<Product />} /> 
        <Route path="/" element={<App openLogin={openLogin} />} />
       <Route path="/cart" element={<Cart />} />
      </Routes>


      <Footer />
    </>
  );
}

export default App;


