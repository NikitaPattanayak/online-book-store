import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaPhoneAlt } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  const links = [
    { title: "Home", link: "/" },
    { title: "About Us", link: "/about" },
    { title: "All Books", link: "/all-books" },
    { title: "Contact", link: "/contact" },
  ];

  return (
    <footer className="bg-blue-600 px-6 md:px-12 py-8 mt-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:justify-between gap-10">
          
          <div className="md:w-1/3">
            <h2 className="text-3xl font-semibold text-white">BookHeaven</h2>
            <p className="mt-3 text-zinc-100 text-sm leading-6">
              Discover your next great read with BookHeaven. We make books
              easily accessible with a simple, reliable, and enjoyable reading
              experience.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-3">
              Quick Links
            </h3>
            <div className="flex flex-col gap-2">
              {links.map((item, i) => (
                <Link
                  to={item.link}
                  key={i}
                  className="text-zinc-100 hover:text-white transition duration-200"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-3">Contact</h3>
            <div className="flex flex-col gap-3 text-zinc-100 text-sm">
              <div className="flex items-center gap-2">
                <FaPhoneAlt />
                <a
                  href="tel:+919876543210"
                  className="hover:text-white transition duration-200"
                >
                  +91 98765 43210
                </a>
              </div>

              <div className="flex items-center gap-2">
                <MdEmail />
                <a
                  href="mailto:support@bookheaven.com?subject=BookHeaven%20Support"
                  className="hover:text-white transition duration-200"
                >
                  support@bookheaven.com
                </a>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">
              Follow Us
            </h3>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/your_username"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-100 hover:text-pink-200 text-2xl transition duration-200"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>

              <a
                href="https://twitter.com/your_username"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-100 hover:text-blue-200 text-2xl transition duration-200"
                aria-label="Twitter"
              >
                <FaXTwitter />
              </a>
            </div>
          </div>
        </div>

        <hr className="my-6 border-white/30" />

        <p className="text-center text-zinc-100 text-sm">
          © 2024 BookHeaven. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;