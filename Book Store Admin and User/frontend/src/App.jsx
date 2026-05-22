import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { authActions } from "./store/auth";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AllBooks from "./pages/AllBooks";
import ViewBookDetails from "./pages/ViewBookDetails";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import Favourite from "./pages/Favourite";
import OrderHistory from "./pages/OrderHistory";
import Settings from "./pages/Settings";
import About from "./pages/About";

import AllOrders from "./components/AdminPages/AllOrders";
import AddBook from "./components/AdminPages/AddBook";
import UpdateBooks from "./components/AdminPages/UpdateBooks";
import ManageBooks from "./components/AdminPages/ManageBooks";
import AdminLogin from "./components/AdminPages/AdminLogin";
import AdminPanel from "./components/AdminPages/AdminPanel";
import Analytics from "./components/AdminPages/Analytics";
import AdminSettings from "./components/AdminPages/AdminSettings";

const App = () => {
  const dispatch = useDispatch();
  const role = useSelector((state) => state.auth.role);
  const location = useLocation();

  useEffect(() => {
    if (
      localStorage.getItem("id") &&
      localStorage.getItem("token") &&
      localStorage.getItem("role")
    ) {
      dispatch(authActions.login());
      dispatch(authActions.changeRole(localStorage.getItem("role")));
    }
  }, [dispatch]);

  const hideLayout =
    location.pathname === "/admin-login" ||
    location.pathname === "/admin-panel" ||
    location.pathname === "/manage-books" ||
    location.pathname === "/analytics" ||
    location.pathname === "/admin-settings" ||
    location.pathname.startsWith("/update-book/") ||
    (role === "admin" &&
      (location.pathname === "/profile" ||
        location.pathname === "/profile/add-book"));

  return (
    <div>
      {!hideLayout && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/all-books" element={<AllBooks />} />
        <Route path="/about" element={<About />} />
        <Route path="/view-book-details/:id" element={<ViewBookDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-panel" element={<AdminPanel />} />
        <Route path="/manage-books" element={<ManageBooks />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/admin-settings" element={<AdminSettings />} />

        <Route path="/profile" element={<Profile />}>
          {role !== "admin" ? (
            <Route index element={<Favourite />} />
          ) : (
            <Route index element={<AllOrders />} />
          )}

          {role === "admin" && (
            <Route path="add-book" element={<AddBook />} />
          )}

          <Route path="order-history" element={<OrderHistory />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {role === "admin" && (
          <Route path="/update-book/:id" element={<UpdateBooks />} />
        )}
      </Routes>

      {!hideLayout && <Footer />}
    </div>
  );
};

export default App;