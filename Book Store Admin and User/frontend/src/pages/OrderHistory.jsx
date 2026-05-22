import React, { useEffect, useState } from "react";
import Loader from "./Loader";
import axios from "axios";
import { Link } from "react-router-dom";

const OrderHistory = () => {
  const [orderHistory, setOrderHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(
          "http://localhost:1000/api/v1/get-order-history",
          { headers }
        );

        setOrderHistory(res.data.data || []);
      } catch (error) {
        console.log("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <Loader />;
  }

  const validOrders = orderHistory.filter((item) => item.book !== null);

  if (validOrders.length === 0) {
    return (
      <div className="h-[80vh] p-4 text-zinc-100 flex flex-col items-center justify-center">
        <h1 className="text-5xl font-semibold text-zinc-500 mb-8">
          No Order History
        </h1>
        <img
          src="https://cdn-icons-png.flaticon.com/128/9961/9961218.png"
          alt="No orders"
          className="h-[20vh]"
        />
      </div>
    );
  }

  return (
    <div className="h-[100%] p-0 md:p-4 text-zinc-100">
      <h1 className="text-3xl md:text-5xl font-semibold text-zinc-500 mb-8">
        Your Order History
      </h1>

      <div className="mt-4 bg-zinc-800 w-full rounded py-2 px-4 flex gap-2">
        <div className="w-[5%]">
          <h1 className="text-center">Sr.</h1>
        </div>
        <div className="w-[25%]">
          <h1>Books</h1>
        </div>
        <div className="w-[40%]">
          <h1>Description</h1>
        </div>
        <div className="w-[10%]">
          <h1>Price</h1>
        </div>
        <div className="w-[15%]">
          <h1>Status</h1>
        </div>
        <div className="w-[5%] hidden md:block">
          <h1>Mode</h1>
        </div>
      </div>

      {validOrders.map((item, i) => (
        <div
          key={item._id || i}
          className="bg-zinc-800 w-full rounded py-2 px-4 flex gap-4 hover:bg-zinc-900 transition-all duration-300"
        >
          <div className="w-[5%]">
            <h1 className="text-center">{i + 1}</h1>
          </div>

          <div className="w-[25%]">
            <Link
              to={`/view-book-details/${item.book._id}`}
              className="hover:text-blue-300"
            >
              {item.book.title}
            </Link>
          </div>

          <div className="w-[40%]">
            <h1>{item.book.desc?.slice(0, 50)}...</h1>
          </div>

          <div className="w-[10%]">
            <h1>₹ {item.book.price}</h1>
          </div>

          <div className="w-[15%] font-semibold">
            {item.status === "Order placed" ? (
              <span className="text-yellow-500">{item.status}</span>
            ) : item.status === "Canceled" ? (
              <span className="text-red-500">{item.status}</span>
            ) : (
              <span className="text-green-500">{item.status}</span>
            )}
          </div>

          <div className="w-[5%] hidden md:block">
            <h1 className="text-sm text-zinc-400">
              {item.paymentMethod || "COD"}
            </h1>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderHistory;