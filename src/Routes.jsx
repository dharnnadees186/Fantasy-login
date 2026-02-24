import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login/login.jsx";
import Signup from "./components/Signup/signup.jsx";
import Home from "./components/Home page/home.jsx";




function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;