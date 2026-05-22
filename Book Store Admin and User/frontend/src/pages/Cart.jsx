import React, { useEffect, useState } from "react";
import axios from "axios";
import { AiFillDelete } from "react-icons/ai";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  const [Cart, setCart] = useState([]);
  const [Total, setTotal] = useState(0);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/");
      return;
    }

    const fetchCart = async () => {
      try {
        const res = await axios.get(
          "http://localhost:1000/api/v1/get-user-cart",
          { headers }
        );
        setCart(res.data.data || []);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCart();
  }, [isLoggedIn, navigate]);

  useEffect(() => {
    const totalAmount = Cart.reduce((acc, item) => acc + (item.price || 0), 0);
    setTotal(totalAmount);
  }, [Cart]);

  const deletItem = async (id) => {
    try {
      const response = await axios.put(
        `http://localhost:1000/api/v1/remove-from-cart/${id}`,
        {},
        { headers }
      );

      alert(response.data.message);
      setCart((prevCart) => prevCart.filter((item) => item._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const PlaceOrder = async (paymentMethod = "COD") => {
    try {
      const response = await axios.post(
        "http://localhost:1000/api/v1/place-order",
        {
          order: Cart,
          paymentMethod: paymentMethod,
        },
        { headers }
      );

      alert(response.data.message);
      navigate("/profile/order-history");
    } catch (error) {
      console.log(error);
      alert("Order place karne me problem aayi");
    }
  };

  const handlePayment = async () => {
    try {
      if (Cart.length === 0) {
        alert("Cart is empty");
        return;
      }

      if (!window.Razorpay) {
        alert("Razorpay SDK load nahi hua");
        return;
      }

      const orderResponse = await axios.post(
        "http://localhost:1000/api/v1/create-order",
        { amount: Total }
      );

      const order = orderResponse.data.order;

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Book Heaven",
        description: "Book Purchase Payment",
        order_id: order.id,
        handler: async function (response) {
          try {
            const verifyResponse = await axios.post(
              "http://localhost:1000/api/v1/verify-payment",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }
            );

            if (verifyResponse.data.success) {
              alert("Payment Successful 🎉");
              await PlaceOrder("Razorpay");
            } else {
              alert("Payment verification failed");
            }
          } catch (error) {
            console.log(error);
            alert("Payment verify karne me error aayi");
          }
        },
        prefill: {
          name: "Nikita",
          email: "nikitapattanayak2004@gmail.com",
          contact: "9999999999",
        },
        theme: {
          color: "#18181b",
        },
        modal: {
          ondismiss: function () {
            alert("Payment popup closed");
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.log(error);
      alert("Payment start karne me error aayi");
    }
  };

  return (
    <div className="h-auto bg-zinc-900 px-12 py-8 relative">
      {Cart.length === 0 ? (
        <div className="h-screen flex items-center justify-center flex-col">
          <h1 className="text-5xl font-semibold text-zinc-400">Empty Cart</h1>
          <img
            src="/empty-cart.png"
            alt="empty cart"
            className="lg:h-[50vh]"
          />
        </div>
      ) : (
        <>
          <h1 className="text-5xl font-semibold text-zinc-500 mb-8">
            Your Cart
          </h1>

          {Cart.map((items) => (
            <div
              className="w-full my-4 rounded flex flex-col md:flex-row p-4 bg-zinc-800 justify-between items-center"
              key={items._id}
            >
              <img
                src={items.url}
                alt="book"
                className="h-[20vh] md:h-[10vh] object-cover"
              />

              <div className="w-full md:w-auto">
                <h1 className="text-2xl text-zinc-100 font-semibold mt-2 md:mt-0">
                  {items.title}
                </h1>

                <p className="text-zinc-300 mt-2">
                  {items.desc?.slice(0, 100) || "No description"}
                </p>
              </div>

              <div className="flex mt-4 w-full md:w-auto items-center justify-between">
                <h2 className="text-zinc-100 text-3xl font-semibold">
                  ₹ {items.price}
                </h2>

                <button
                  className="bg-red-100 text-red-700 border border-red-700 rounded p-2 ms-12"
                  onClick={() => deletItem(items._id)}
                >
                  <AiFillDelete />
                </button>
              </div>
            </div>
          ))}

          <div className="mt-4 w-full flex items-center justify-end">
            <div className="p-4 bg-zinc-800 rounded">
              <h1 className="text-3xl text-zinc-200 font-semibold">
                Total Amount
              </h1>

              <div className="mt-3 flex items-center justify-between text-xl text-zinc-200">
                <h2>{Cart.length} books</h2>
                <h2>₹ {Total}</h2>
              </div>

              <div className="w-full mt-3">
                <button
                  className="bg-zinc-100 rounded px-4 py-2 w-full font-semibold hover:bg-zinc-200"
                  onClick={() => setShowPaymentOptions(true)}
                >
                  Place your order
                </button>
              </div>
            </div>
          </div>

          {showPaymentOptions && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-zinc-800 p-6 rounded-lg w-[90%] max-w-md">
                <h2 className="text-2xl text-white font-semibold mb-4 text-center">
                  Choose Payment Method
                </h2>

                <div className="flex flex-col gap-4">
                  <button
                    className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded"
                    onClick={async () => {
                      setShowPaymentOptions(false);
                      await PlaceOrder("COD");
                    }}
                  >
                    Cash on Delivery
                  </button>

                  <button
                    className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded"
                    onClick={async () => {
                      setShowPaymentOptions(false);
                      await handlePayment();
                    }}
                  >
                    Pay with Razorpay
                  </button>

                  <button
                    className="bg-zinc-600 hover:bg-zinc-700 text-white font-semibold py-2 rounded"
                    onClick={() => setShowPaymentOptions(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Cart;