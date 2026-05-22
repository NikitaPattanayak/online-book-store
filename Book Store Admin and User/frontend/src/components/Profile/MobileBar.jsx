import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const MobileBar = () => {
  const role = useSelector((state) => state.auth.role);

  return (
    <>
      {role !== "admin" && (
        <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-2 lg:hidden bg-zinc-800 p-2 rounded-md">
          <Link
            to="/profile"
            className="text-zinc-100 font-semibold w-full sm:w-auto px-4 py-2 text-center hover:bg-zinc-700 rounded transition-all duration-300"
          >
            Favourites
          </Link>

          <Link
            to="/profile/order-history"
            className="text-zinc-100 font-semibold w-full sm:w-auto px-4 py-2 text-center hover:bg-zinc-700 rounded transition-all duration-300"
          >
            Order History
          </Link>

          <Link
            to="/profile/settings"
            className="text-zinc-100 font-semibold w-full sm:w-auto px-4 py-2 text-center hover:bg-zinc-700 rounded transition-all duration-300"
          >
            Settings
          </Link>
        </div>
      )}

      {role === "admin" && (
        <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-2 lg:hidden bg-zinc-800 p-2 rounded-md">
          <Link
            to="/admin-panel"
            className="text-zinc-100 font-semibold w-full sm:w-auto px-4 py-2 text-center hover:bg-zinc-700 rounded transition-all duration-300"
          >
            Dashboard
          </Link>

          <Link
            to="/"
            className="text-zinc-100 font-semibold w-full sm:w-auto px-4 py-2 text-center hover:bg-zinc-700 rounded transition-all duration-300"
          >
            Home
          </Link>

          <Link
            to="/all-books"
            className="text-zinc-100 font-semibold w-full sm:w-auto px-4 py-2 text-center hover:bg-zinc-700 rounded transition-all duration-300"
          >
            All Books
          </Link>

          <Link
            to="/profile"
            className="text-zinc-100 font-semibold w-full sm:w-auto px-4 py-2 text-center hover:bg-zinc-700 rounded transition-all duration-300"
          >
            All Orders
          </Link>

          <Link
            to="/profile/add-book"
            className="text-zinc-100 font-semibold w-full sm:w-auto px-4 py-2 text-center hover:bg-zinc-700 rounded transition-all duration-300"
          >
            Add Book
          </Link>
        </div>
      )}
    </>
  );
};

export default MobileBar;