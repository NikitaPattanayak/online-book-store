import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { authActions } from "../../store/auth";

const AdminLogin = () => {
  const [data, setData] = useState({
    login: "",
    password: "",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const change = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!data.login || !data.password) {
      alert("All fields are required");
      return;
    }

    try {
      const response = await axios.post("http://localhost:1000/api/v1/login", {
        login: data.login,
        password: data.password,
      });

      const resData = response.data;

      if (resData.status === "Success") {
        if (resData.role !== "admin") {
          alert("You are not an admin");
          return;
        }

        localStorage.setItem("id", resData.id);
        localStorage.setItem("token", resData.token);
        localStorage.setItem("role", resData.role);
        localStorage.setItem("adminLogin", "true");
        localStorage.setItem("adminName", data.login);

        dispatch(authActions.login());
        dispatch(authActions.changeRole(resData.role));

        alert("Admin login successful");
        navigate("/admin-panel");
      } else {
        alert(resData.message);
      }
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Admin login failed");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-lg">
        <h1 className="text-3xl font-bold text-white text-center mb-2">
          Admin Login
        </h1>
        <p className="text-zinc-400 text-center mb-6">
          Login with your admin account
        </p>

        <form onSubmit={submit} className="flex flex-col gap-4">
          <div>
            <label className="text-zinc-400 text-sm">Username or Email</label>
            <input
              type="text"
              name="login"
              placeholder="Enter username or email"
              value={data.login}
              onChange={change}
              className="w-full mt-2 bg-zinc-800 text-white px-4 py-3 rounded-lg outline-none border border-zinc-700 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-zinc-400 text-sm">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={data.password}
              onChange={change}
              className="w-full mt-2 bg-zinc-800 text-white px-4 py-3 rounded-lg outline-none border border-zinc-700 focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="mt-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-all duration-300"
          >
            Login as Admin
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;