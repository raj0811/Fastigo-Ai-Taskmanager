import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Pages/Login";
import Home from "./Pages/Home";
import Signup from "./Pages/Signup";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

function App() {
  return (
    <BrowserRouter>

      {/* ✅ TOAST CONTAINER (PUT HERE ONLY ONCE) */}
      <ToastContainer position="top-right" autoClose={3000} />

      <Routes>

        {/* Default route */}
        <Route
          path="/"
          element={
            isAuthenticated() ? (
              <Navigate to="/home" />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        {/* Signup */}
        <Route path="/signup" element={<Signup />} />
        {/* Login */}
        <Route
          path="/login"
          element={
            isAuthenticated() ? (
              <Navigate to="/home" />
            ) : (
              <Login />
            )
          }
        />

        {/* Home (protected) */}
        <Route
          path="/home"
          element={
            isAuthenticated() ? (
              <Home />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;