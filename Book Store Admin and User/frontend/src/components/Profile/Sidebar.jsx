import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowRightFromBracket } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { authActions } from "../../store/auth";

const Sidebar = ({ ProfileData }) => {
  const dispatch = useDispatch();
  const history = useNavigate();
  const role = useSelector((state) => state.auth.role);

  return (
    <div className="w-full h-auto bg-zinc-800 rounded-lg p-4 flex flex-col items-center justify-between">
      <div className="flex flex-col items-center w-full">
        <img
          src={ProfileData.avatar}
          alt="profile"
          className="h-20 w-20 md:h-24 md:w-24 rounded-full object-cover"
        />

        <p className="mt-3 text-lg md:text-xl text-zinc-100 font-semibold text-center">
          {ProfileData.username}
        </p>

        <p className="mt-1 text-sm md:text-base text-zinc-300 text-center break-all">
          {ProfileData.email}
        </p>

        <div className="w-full mt-4 h-[1px] bg-zinc-500"></div>
      </div>

      {role !== "admin" && (
        <div className="w-full hidden lg:flex flex-col items-center justify-center mt-4">
          <Link
            to="/profile"
            className="text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 rounded transition-all duration-300"
          >
            Favourites
          </Link>

          <Link
            to="/profile/order-history"
            className="text-zinc-100 font-semibold w-full py-2 mt-3 text-center hover:bg-zinc-900 rounded transition-all duration-300"
          >
            Order History
          </Link>

          <Link
            to="/profile/settings"
            className="text-zinc-100 font-semibold w-full py-2 mt-3 text-center hover:bg-zinc-900 rounded transition-all duration-300"
          >
            Settings
          </Link>
        </div>
      )}

      {role === "admin" && (
        <div className="w-full hidden lg:flex flex-col items-center justify-center mt-4">
          <Link
            to="/admin-panel"
            className="text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 rounded transition-all duration-300"
          >
            Dashboard
          </Link>

          <Link
            to="/profile"
            className="text-zinc-100 font-semibold w-full py-2 mt-3 text-center hover:bg-zinc-900 rounded transition-all duration-300"
          >
            All Orders
          </Link>

          <Link
            to="/profile/add-book"
            className="text-zinc-100 font-semibold w-full py-2 mt-3 text-center hover:bg-zinc-900 rounded transition-all duration-300"
          >
            Add Book
          </Link>
        </div>
      )}

      <button
        className="bg-zinc-900 w-full mt-5 text-white font-semibold flex items-center justify-center py-2 rounded hover:bg-white hover:text-zinc-900 transition-all duration-300"
        onClick={() => {
          dispatch(authActions.logout());
          dispatch(authActions.changeRole("user"));
          localStorage.removeItem("id");
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          history("/");
        }}
      >
        Log Out <FaArrowRightFromBracket className="ms-3" />
      </button>
    </div>
  );
};

export default Sidebar;