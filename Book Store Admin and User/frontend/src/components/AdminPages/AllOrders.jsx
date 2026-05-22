import React, { useEffect, useState } from "react";
import Loader from "../../pages/Loader";
import { FaUserLarge, FaCheck } from "react-icons/fa6";
import axios from "axios";
import { Link } from "react-router-dom";
import { IoOpenOutline } from "react-icons/io5";
import SeeUserData from "./SeeUserData";

const AllOrders = () => {
  const [orderHistory, setOrderHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userDiv, setUserDiv] = useState("hidden");
  const [userDivData, setUserDivData] = useState(null);
  const [editableDiv, setEditableDiv] = useState(-1);
  const [values, setValues] = useState({ status: "" });

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        "http://localhost:1000/api/v1/get-all-orders",
        { headers }
      );
      setOrderHistory(res.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const change = (e) => {
    const { value } = e.target;
    setValues({ status: value });
  };

  const submitChanges = async (i) => {
    try {
      const id = orderHistory[i]._id;

      const response = await axios.put(
        `http://localhost:1000/api/v1/update-status/${id}`,
        values,
        { headers }
      );

      alert(response.data.message);
      setEditableDiv(-1);
      fetchOrders();
    } catch (error) {
      console.log(error);
    }
  };

  const getStatusColor = (status) => {
    if (status === "Order placed") return "text-yellow-400";
    if (status === "Canceled") return "text-red-500";
    if (status === "Out for delivery") return "text-blue-400";
    return "text-green-500";
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      {orderHistory.length === 0 && (
        <div className="h-[80vh] p-4 text-zinc-100">
          <div className="h-full flex flex-col items-center justify-center">
            <h1 className="text-4xl md:text-5xl font-semibold text-zinc-500 mb-8 text-center">
              No Order History
            </h1>
            <img
              src="https://cdn-icons-png.flaticon.com/128/9961/9961218.png"
              alt="No orders"
              className="h-[20vh] mb-8"
            />
          </div>
        </div>
      )}

      {orderHistory.length > 0 && (
        <div className="min-h-screen p-3 md:p-6 text-zinc-100">
          <div className="mb-6">
            <h1 className="text-3xl md:text-5xl font-bold text-white">
              All Orders
            </h1>
            <p className="text-zinc-400 mt-2">
              Track customer orders and update delivery status
            </p>
          </div>

          <div className="hidden md:flex bg-zinc-800 rounded-t-xl py-3 px-4 border-b border-zinc-700 font-semibold text-sm">
            <div className="w-[6%] text-center">Sr.</div>
            <div className="w-[24%]">Book</div>
            <div className="w-[30%]">Description</div>
            <div className="w-[10%]">Price</div>
            <div className="w-[20%]">Status</div>
            <div className="w-[10%] flex justify-center">
              <FaUserLarge />
            </div>
          </div>

          <div className="space-y-3 md:space-y-0">
            {orderHistory.map((item, i) => (
              <div
                key={item._id}
                className="bg-zinc-800 md:rounded-none rounded-xl py-4 px-4 border-b border-zinc-700 hover:bg-zinc-900 transition-all duration-300"
              >
                <div className="hidden md:flex items-start">
                  <div className="w-[6%] text-center pt-1">{i + 1}</div>

                  <div className="w-[24%]">
                    <Link
                      to={item.book?._id ? `/view-book-details/${item.book._id}` : "#"}
                      className="hover:text-blue-300 font-medium"
                    >
                      {item.book?.title || "Book not found"}
                    </Link>
                  </div>

                  <div className="w-[30%] text-zinc-300">
                    {item.book?.desc
                      ? `${item.book.desc.slice(0, 60)}...`
                      : "No description"}
                  </div>

                  <div className="w-[10%]">₹ {item.book?.price || 0}</div>

                  <div className="w-[20%]">
                    {editableDiv === i ? (
                      <div className="flex items-center gap-2">
                        <select
                          name="status"
                          className="bg-zinc-700 text-white px-2 py-1 rounded outline-none"
                          defaultValue={item.status}
                          onChange={change}
                        >
                          {[
                            "Order placed",
                            "Out for delivery",
                            "Delivered",
                            "Canceled",
                          ].map((status, index) => (
                            <option value={status} key={index}>
                              {status}
                            </option>
                          ))}
                        </select>

                        <button
                          className="text-green-500 hover:text-green-400"
                          onClick={() => submitChanges(i)}
                        >
                          <FaCheck />
                        </button>
                      </div>
                    ) : (
                      <button
                        className={`font-semibold ${getStatusColor(item.status)}`}
                        onClick={() => {
                          setEditableDiv(i);
                          setValues({ status: item.status });
                        }}
                      >
                        {item.status}
                      </button>
                    )}
                  </div>

                  <div className="w-[10%] flex justify-center">
                    <button
                      className="text-xl hover:text-orange-500"
                      onClick={() => {
                        setUserDiv("fixed");
                        setUserDivData(item.user);
                      }}
                    >
                      <IoOpenOutline />
                    </button>
                  </div>
                </div>

                <div className="md:hidden space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-zinc-400 text-sm">Order #{i + 1}</p>
                      <Link
                        to={item.book?._id ? `/view-book-details/${item.book._id}` : "#"}
                        className="text-lg font-semibold hover:text-blue-300"
                      >
                        {item.book?.title || "Book not found"}
                      </Link>
                    </div>

                    <button
                      className="text-xl hover:text-orange-500"
                      onClick={() => {
                        setUserDiv("fixed");
                        setUserDivData(item.user);
                      }}
                    >
                      <IoOpenOutline />
                    </button>
                  </div>

                  <p className="text-zinc-300 text-sm">
                    {item.book?.desc
                      ? `${item.book.desc.slice(0, 80)}...`
                      : "No description"}
                  </p>

                  <div className="flex items-center justify-between">
                    <p className="font-medium">₹ {item.book?.price || 0}</p>

                    {editableDiv === i ? (
                      <div className="flex items-center gap-2">
                        <select
                          name="status"
                          className="bg-zinc-700 text-white px-2 py-1 rounded outline-none text-sm"
                          defaultValue={item.status}
                          onChange={change}
                        >
                          {[
                            "Order placed",
                            "Out for delivery",
                            "Delivered",
                            "Canceled",
                          ].map((status, index) => (
                            <option value={status} key={index}>
                              {status}
                            </option>
                          ))}
                        </select>

                        <button
                          className="text-green-500 hover:text-green-400"
                          onClick={() => submitChanges(i)}
                        >
                          <FaCheck />
                        </button>
                      </div>
                    ) : (
                      <button
                        className={`font-semibold ${getStatusColor(item.status)}`}
                        onClick={() => {
                          setEditableDiv(i);
                          setValues({ status: item.status });
                        }}
                      >
                        {item.status}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {userDivData && (
        <SeeUserData
          userDivData={userDivData}
          userDiv={userDiv}
          setuserDiv={setUserDiv}
        />
      )}
    </>
  );
};

export default AllOrders;