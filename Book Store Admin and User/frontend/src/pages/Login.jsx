import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { authActions } from "../store/auth";

const Login = () => {
  const [Data, setData] = useState({ login: "", password: "" });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);

  useEffect(() => {
    if (isLoggedIn) {
      if (role === "admin") {
        navigate("/admin-panel");
      } else {
        navigate("/profile");
      }
    }
  }, [isLoggedIn, role, navigate]);

  const change = (e) => {
    const { name, value } = e.target;
    setData({ ...Data, [name]: value });
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!Data.login || !Data.password) {
      alert("All fields are required");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:1000/api/v1/login",
        {
          login: Data.login,
          password: Data.password,
        }
      );

      const data = response.data;

      if (data.status === "Success") {
        localStorage.setItem("id", data.id);
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);

        dispatch(authActions.login());
        dispatch(authActions.changeRole(data.role));

        setData({ login: "", password: "" });

        if (data.role === "admin") {
          navigate("/admin-panel");
        } else {
          navigate("/profile");
        }
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error.response?.data);
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="h-screen bg-zinc-900 px-12 py-8 flex items-center justify-center">
      <div className="bg-zinc-800 rounded-lg px-8 py-5 w-full md:w-3/6 lg:w-2/6">
        <p className="text-zinc-200 text-xl">Login</p>

        <form className="mt-4" onSubmit={submit}>
          <div>
            <label className="text-zinc-400">Username or Email</label>
            <input
              type="text"
              name="login"
              placeholder="username or email"
              value={Data.login}
              onChange={change}
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
            />
          </div>

          <div className="mt-4">
            <label className="text-zinc-400">Password</label>
            <input
              type="password"
              name="password"
              placeholder="password"
              value={Data.password}
              onChange={change}
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
            />
          </div>

          <div className="mt-4">
            <button
              type="submit"
              className="w-full bg-blue-500 text-white font-semibold py-2 rounded hover:bg-blue-600 transition-all duration-300"
            >
              Login
            </button>
          </div>

          <p className="flex mt-4 items-center justify-center text-zinc-200 font-semibold">
            Or
          </p>

          <p className="flex mt-4 items-center justify-center text-zinc-500 font-semibold">
            Don't have an account? &nbsp;
            <Link to="/signup" className="hover:text-blue-500">
              <u>Sign Up</u>
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;