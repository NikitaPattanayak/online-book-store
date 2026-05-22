import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);

  const [search, setSearch] = useState("");
  const [Nav, setNav] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (search.trim() !== "") {
      navigate(`/all-books?q=${search}`);
      setSearch("");
      setNav(false);
    }
  };

  let links = [
    { title: "Home", link: "/" },
    { title: "All Books", link: "/all-books" },
    { title: "About Us", link: "/about" },
    { title: "Cart", link: "/cart" },
    { title: "Profile", link: "/profile" },
    { title: "Admin Profile", link: "/profile" },
  ];

  if (isLoggedIn === false) {
    links.splice(3, 3);
  }
  if (isLoggedIn === true && role === "user") {
    links.splice(5, 1);
  }
  if (role === "admin") {
    links.splice(4, 1);
  }

  return (
    <>
      <nav className="w-full bg-zinc-800 text-white px-4 sm:px-6 lg:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-3 text-xl sm:text-2xl font-semibold"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/128/10433/10433049.png"
              alt="logo"
              className="h-9 w-9 sm:h-10 sm:w-10"
            />
            <span>BookHeaven</span>
          </Link>

          <form
            onSubmit={handleSearchSubmit}
            className="hidden lg:flex flex-1 max-w-md mx-6"
          >
            <input
              type="text"
              placeholder="Search books..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-3 py-2 rounded-l bg-zinc-700 text-white border border-gray-500 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-blue-500 px-4 rounded-r hover:bg-blue-600"
            >
              🔍
            </button>
          </form>

          <div className="hidden lg:flex items-center gap-5">
            {links.map((item, i) => (
              <Link
                key={i}
                to={item.link}
                className="hover:text-blue-300 transition-all duration-300"
              >
                {item.title}
              </Link>
            ))}

            {isLoggedIn === false && (
              <>
                <Link
                  to="/login"
                  className="rounded border border-blue-500 px-3 py-1 hover:bg-white hover:text-zinc-900 transition-all duration-300"
                >
                  LogIn
                </Link>

                <Link
                  to="/signup"
                  className="rounded bg-blue-500 px-3 py-1 hover:bg-white hover:text-zinc-900 transition-all duration-300"
                >
                  SignUp
                </Link>

                <button
                  onClick={() => navigate("/login")}
                  className="rounded border border-yellow-500 px-3 py-1 hover:bg-yellow-500 hover:text-zinc-900 transition-all duration-300"
                  title="Admin Login"
                >
                  Admin
                </button>
              </>
            )}
          </div>

          <button
            className="lg:hidden text-2xl px-2"
            type="button"
            onClick={() => setNav(!Nav)}
          >
            ☰
          </button>
        </div>
      </nav>

      {Nav && (
        <div className="lg:hidden bg-zinc-800 text-white px-4 sm:px-6 pb-4">
          <form onSubmit={handleSearchSubmit} className="w-full my-3 flex">
            <input
              type="text"
              placeholder="Search books..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-3 py-2 rounded-l bg-zinc-700 text-white border border-gray-500 focus:outline-none"
            />
            <button type="submit" className="bg-blue-500 px-4 rounded-r">
              🔍
            </button>
          </form>

          <div className="flex flex-col gap-3">
            {links.map((item, i) => (
              <Link
                key={i}
                to={item.link}
                onClick={() => setNav(false)}
                className="py-2 text-center rounded hover:bg-zinc-700 transition-all duration-300"
              >
                {item.title}
              </Link>
            ))}

            {isLoggedIn === false && (
              <>
                <Link
                  to="/login"
                  onClick={() => setNav(false)}
                  className="py-2 text-center rounded border border-blue-500 hover:bg-white hover:text-zinc-900 transition-all duration-300"
                >
                  LogIn
                </Link>

                <Link
                  to="/signup"
                  onClick={() => setNav(false)}
                  className="py-2 text-center rounded bg-blue-500 hover:bg-white hover:text-zinc-900 transition-all duration-300"
                >
                  SignUp
                </Link>

                <button
                  onClick={() => {
                    navigate("/login");
                    setNav(false);
                  }}
                  className="py-2 text-center rounded border border-yellow-500 hover:bg-yellow-500 hover:text-zinc-900 transition-all duration-300"
                >
                  Admin
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;