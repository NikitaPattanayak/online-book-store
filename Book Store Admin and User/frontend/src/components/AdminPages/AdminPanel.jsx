import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AdminPanel = () => {
  const navigate = useNavigate();
  const adminName = localStorage.getItem("adminName");

  const [totalBooks, setTotalBooks] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalSales, setTotalSales] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [recentOrders, setRecentOrders] = useState([]);

  const handleLogout = () => {
    localStorage.removeItem("adminLogin");
    localStorage.removeItem("adminName");
    navigate("/");
  };

  useEffect(() => {
    const headers = {
      id: localStorage.getItem("id"),
      authorization: `Bearer ${localStorage.getItem("token")}`,
    };

    const fetchBooksCount = async () => {
      try {
        const response = await axios.get(
          "http://localhost:1000/api/v1/get-books-count"
        );
        setTotalBooks(response.data.count);
      } catch (error) {
        console.log(error);
      }
    };

    const fetchOrdersCount = async () => {
      try {
        const response = await axios.get(
          "http://localhost:1000/api/v1/get-orders-count",
          { headers }
        );
        setTotalOrders(response.data.count);
      } catch (error) {
        console.log(error);
      }
    };

    const fetchTotalSales = async () => {
      try {
        const response = await axios.get(
          "http://localhost:1000/api/v1/get-total-sales",
          { headers }
        );
        setTotalSales(response.data.totalSales);
      } catch (error) {
        console.log(error);
      }
    };

    const fetchUsersCount = async () => {
      try {
        const response = await axios.get(
          "http://localhost:1000/api/v1/get-users-count",
          { headers }
        );
        setTotalUsers(response.data.count);
      } catch (error) {
        console.log(error);
      }
    };

    const fetchRecentOrders = async () => {
      try {
        const response = await axios.get(
          "http://localhost:1000/api/v1/get-recent-orders",
          { headers }
        );
        setRecentOrders(response.data.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchBooksCount();
    fetchOrdersCount();
    fetchTotalSales();
    fetchUsersCount();
    fetchRecentOrders();
  }, []);

  const getStatusColor = (status) => {
    if (status === "Order placed") return "text-yellow-400";
    if (status === "Out for delivery") return "text-blue-400";
    if (status === "Canceled") return "text-red-500";
    return "text-green-500";
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">
      <div className="w-[260px] bg-zinc-900 border-r border-zinc-800 hidden md:flex flex-col justify-between">
        <div>
          <div className="px-6 py-5 border-b border-zinc-800">
            <h1 className="text-2xl font-bold text-blue-400">BookHeaven</h1>
            <p className="text-sm text-zinc-400 mt-1">Admin Dashboard</p>
          </div>

          <div className="p-4 space-y-3">
            <button
              onClick={() => navigate("/admin-panel")}
              className="w-full text-left px-4 py-3 rounded-lg bg-blue-500 hover:bg-blue-600 transition-all duration-300"
            >
              Dashboard
            </button>

            <button
              onClick={() => navigate("/")}
              className="w-full text-left px-4 py-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-all duration-300"
            >
              Home
            </button>

            <button
              onClick={() => navigate("/all-books")}
              className="w-full text-left px-4 py-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-all duration-300"
            >
              All Books
            </button>

            <button
              onClick={() => navigate("/profile/add-book")}
              className="w-full text-left px-4 py-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-all duration-300"
            >
              Add Book
            </button>

            <button
              onClick={() => navigate("/manage-books")}
              className="w-full text-left px-4 py-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-all duration-300"
            >
              Manage Books
            </button>

            <button
              onClick={() => navigate("/profile")}
              className="w-full text-left px-4 py-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-all duration-300"
            >
              All Orders
            </button>

            <button
              onClick={() => navigate("/analytics")}
              className="w-full text-left px-4 py-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-all duration-300"
            >
              Analytics
            </button>

            <button
              onClick={() => navigate("/admin-settings")}
              className="w-full text-left px-4 py-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-all duration-300"
            >
              Settings
            </button>
          </div>
        </div>

        <div className="p-4 border-t border-zinc-800">
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 hover:bg-red-600 px-4 py-3 rounded-lg transition-all duration-300"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="flex-1">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-6 py-5 border-b border-zinc-800 bg-zinc-900">
          <div>
            <h2 className="text-3xl font-bold">Dashboard</h2>
            <p className="text-zinc-400 mt-1">
              Welcome back, {adminName || "Admin"}
            </p>
          </div>

          <div className="bg-zinc-800 px-4 py-2 rounded-lg text-sm text-zinc-300">
            Manage books, orders and sales
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <p className="text-zinc-400 text-sm">Total Books</p>
              <h3 className="text-3xl font-bold mt-2">{totalBooks}</h3>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <p className="text-zinc-400 text-sm">Total Orders</p>
              <h3 className="text-3xl font-bold mt-2">{totalOrders}</h3>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <p className="text-zinc-400 text-sm">Total Sales</p>
              <h3 className="text-3xl font-bold mt-2">₹{totalSales}</h3>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <p className="text-zinc-400 text-sm">Customers</p>
              <h3 className="text-3xl font-bold mt-2">{totalUsers}</h3>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <h3 className="text-2xl font-semibold text-white">Admin Overview</h3>
            <p className="text-zinc-400 mt-3 leading-7">
              Use the left sidebar to access the website home page, browse all
              books, add and manage books, track customer orders, view
              analytics, and update admin settings.
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-semibold text-white">
                Recent Orders
              </h3>
              <button
                onClick={() => navigate("/profile")}
                className="text-sm text-blue-400 hover:text-blue-300"
              >
                View All
              </button>
            </div>

            {recentOrders.length === 0 ? (
              <p className="text-zinc-400">No recent orders found.</p>
            ) : (
              <div className="space-y-3">
                {recentOrders.map((item) => (
                  <div
                    key={item._id}
                    className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 bg-zinc-800 rounded-xl p-4"
                  >
                    <div>
                      <p className="text-white font-semibold">
                        {item.book?.title || "Book not found"}
                      </p>
                      <p className="text-sm text-zinc-400">
                        {item.user?.username || "Unknown user"}
                      </p>
                    </div>

                    <div className="flex flex-col md:items-end">
                      <p className="text-white font-semibold">
                        ₹{item.book?.price || 0}
                      </p>
                      <p
                        className={`text-sm font-medium ${getStatusColor(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;