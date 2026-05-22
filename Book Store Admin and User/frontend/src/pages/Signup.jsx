import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";

const Signup = () => {
  const history = useNavigate();
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  if (isLoggedIn === true) {
    history("/");
  }

  const [Data, setData] = useState({
    username: "",
    email: "",
    password: "",
    buildingNo: "",
    streetNo: "",
    pincode: "",
  });

  const change = (e) => {
    const { name, value } = e.target;

    if (name === "pincode") {
      // only numeric, max 6 digits
      if (/^\d{0,6}$/.test(value)) {
        setData({ ...Data, [name]: value });
      }
    } else {
      setData({ ...Data, [name]: value });
    }
  };

  const submit = async () => {
    try {
      // empty field check
      if (
        Data.username === "" ||
        Data.email === "" ||
        Data.password === "" ||
        Data.buildingNo === "" ||
        Data.streetNo === "" ||
        Data.pincode === ""
      ) {
        alert("All fields are required");
        return;
      }

      // username length validation
      if (Data.username.length < 4) {
        alert("Username must be at least 4 characters");
        return;
      }

      // username letters only validation
      const usernameRegex = /^[A-Za-z]+$/;
      if (!usernameRegex.test(Data.username)) {
        alert("Username must contain only letters");
        return;
      }

      // email validation
      const emailRegex =
        /^[A-Za-z][A-Za-z0-9._%+-]*@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

      if (!emailRegex.test(Data.email)) {
        alert("Email must contain letters. Example: nikita123@gmail.com");
        return;
      }

      // password validation
      if (Data.password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
      }

      // buildingNo and streetNo validation
      const addressFieldRegex = /^[A-Za-z0-9\s,./-]+$/;

      if (!addressFieldRegex.test(Data.buildingNo)) {
        alert("Building No can contain letters, numbers and basic symbols only");
        return;
      }

      if (!addressFieldRegex.test(Data.streetNo)) {
        alert("Street No can contain letters, numbers and basic symbols only");
        return;
      }

      // pincode validation
      const pincodeRegex = /^\d{6}$/;
      if (!pincodeRegex.test(Data.pincode)) {
        alert("Pincode must be exactly 6 numeric digits");
        return;
      }

      const response = await axios.post(
        "http://localhost:1000/api/v1/sign-up",
        Data
      );

      setData({
        username: "",
        email: "",
        password: "",
        buildingNo: "",
        streetNo: "",
        pincode: "",
      });

      alert(response.data.message);
      history("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="h-auto bg-zinc-900 px-12 py-8 flex items-center justify-center">
      <div className="bg-zinc-800 rounded-lg px-8 py-5 w-full md:w-3/6 lg:w-2/6">
        <p className="text-zinc-200 text-xl">Sign Up</p>

        <div className="mt-4">
          <div>
            <label className="text-zinc-400">Username</label>
            <input
              type="text"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
              placeholder="username"
              name="username"
              value={Data.username}
              onChange={change}
            />
          </div>

          <div className="mt-4">
            <label className="text-zinc-400">Email</label>
            <input
              type="text"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
              placeholder="xyz@example.com"
              name="email"
              value={Data.email}
              onChange={change}
            />
          </div>

          <div className="mt-4">
            <label className="text-zinc-400">Password</label>
            <input
              type="password"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
              placeholder="password"
              name="password"
              value={Data.password}
              onChange={change}
            />
          </div>

          <div className="mt-4">
            <label className="text-zinc-400">Building No</label>
            <input
              type="text"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
              placeholder="A-12 / 45"
              name="buildingNo"
              value={Data.buildingNo}
              onChange={change}
            />
          </div>

          <div className="mt-4">
            <label className="text-zinc-400">Street No</label>
            <input
              type="text"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
              placeholder="Street 5"
              name="streetNo"
              value={Data.streetNo}
              onChange={change}
            />
          </div>

          <div className="mt-4">
            <label className="text-zinc-400">Pincode</label>
            <input
              type="text"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
              placeholder="751001"
              name="pincode"
              value={Data.pincode}
              onChange={change}
              maxLength={6}
            />
          </div>

          <div className="mt-4">
            <button
              className="w-full bg-blue-500 text-white font-semibold py-2 rounded hover:bg-blue-600 transition-all duration-300"
              onClick={submit}
            >
              Sign Up
            </button>
          </div>

          <p className="flex mt-4 items-center justify-center text-zinc-200 font-semibold">
            Or
          </p>

          <p className="flex mt-4 items-center justify-center text-zinc-500 font-semibold">
            Already have an account? &nbsp;
            <Link to="/login" className="hover:text-blue-500">
              <u>Log In</u>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;