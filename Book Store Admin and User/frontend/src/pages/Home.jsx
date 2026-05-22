import React, { useEffect } from "react";
import Hero from "../components/Home/Hero";
import RecentlyAdded from "../components/Home/RecentlyAdded";

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Hero />
      <RecentlyAdded />

      {/* WHY CHOOSE BOOKHEAVEN */}
      <div className="bg-zinc-900 text-white px-10 py-12">
        <h2 className="text-4xl font-semibold text-center text-yellow-100 mb-10">
          Why Choose BookHeaven?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-zinc-800 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold text-yellow-100 mb-3">
              Huge Book Collection
            </h3>
            <p className="text-zinc-300">
              Explore a wide range of books including fiction, self-help,
              academic, and motivational books.
            </p>
          </div>

          <div className="bg-zinc-800 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold text-yellow-100 mb-3">
              Affordable Prices
            </h3>
            <p className="text-zinc-300">
              Get your favourite books at the best prices with a smooth
              and easy ordering experience.
            </p>
          </div>

          <div className="bg-zinc-800 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold text-yellow-100 mb-3">
              Easy Ordering
            </h3>
            <p className="text-zinc-300">
              Order books quickly through our simple and user-friendly
              interface designed for readers.
            </p>
          </div>

        </div>
      </div>


      {/* ABOUT BOOKHEAVEN */}
      <div className="w-full bg-black text-white px-10 py-16">

        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold mb-6">ABOUT BOOKHEAVEN</h2>

          <p className="text-zinc-300 leading-7">
            BookHeaven is an online platform designed to make books easily
            accessible to everyone. Our goal is to provide readers with a
            wide variety of books ranging from popular titles to locally
            available books from small sellers and independent publishers.

            <br /><br />

            We believe that even the smallest and less-known books deserve
            to reach readers who are searching for them. BookHeaven supports
            local book sellers and helps their collections reach a wider
            audience.

            <br /><br />

            Our platform focuses on quick and reliable delivery while trying
            to reach readers across urban areas efficiently. BookHeaven aims
            to connect readers with the books they love while making the
            buying process simple, affordable, and convenient.
          </p>
        </div>


        {/* CONTACT */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6">CONTACT</h2>

          <p className="mb-2">📞 Phone: +91 98765 43210</p>
          <p className="mb-2">📧 Email: support@bookheaven.com</p>

          <p className="mt-4">
            <span className="font-semibold">Customer Support:</span> help@bookheaven.com
          </p>

          <p>
            <span className="font-semibold">Business Inquiries:</span> business@bookheaven.com
          </p>

          <p>
            <span className="font-semibold">Partnership:</span> partner@bookheaven.com
          </p>
        </div>

      </div>

    </>
  );
};

export default Home;