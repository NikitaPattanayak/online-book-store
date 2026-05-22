import React from "react";

const About = () => {
  return (
    <div className="bg-zinc-900 text-white min-h-screen px-6 py-10 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-400 mb-4">About BookHeaven</h1>
        <p className="text-zinc-300 text-lg leading-8 mb-8">
          BookHeaven is an online bookstore designed for readers who want a simple,
          affordable, and comfortable way to discover and buy books. Our website is
          created to make book shopping easy for everyone, whether they are students,
          casual readers, or passionate book lovers.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="bg-zinc-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-2xl font-semibold text-blue-300 mb-3">
              Why BookHeaven is Different
            </h2>
            <p className="text-zinc-300 leading-7">
              Unlike many other websites, BookHeaven focuses on making books more
              accessible and reader-friendly. We try to provide not only popular books
              but also books that are not easily found on every platform. This makes
              our website special for readers looking for variety and value.
            </p>
          </div>

          <div className="bg-zinc-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-2xl font-semibold text-blue-300 mb-3">
              Why Our Books Are Affordable
            </h2>
            <p className="text-zinc-300 leading-7">
              Our goal is to make reading affordable. BookHeaven offers books at
              reasonable prices so that more people can enjoy reading without worrying
              too much about cost. We aim to provide a budget-friendly experience for
              students and everyday readers.
            </p>
          </div>

          <div className="bg-zinc-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-2xl font-semibold text-blue-300 mb-3">
              Easy Purchase Process
            </h2>
            <p className="text-zinc-300 leading-7">
              Buying from BookHeaven is simple. Users can browse books, search for
              their favorite titles, view book details, add books to the cart, and
              place orders easily. The website is designed with a clean interface so
              users can shop without confusion.
            </p>
          </div>

          <div className="bg-zinc-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-2xl font-semibold text-blue-300 mb-3">
              More Choice for Readers
            </h2>
            <p className="text-zinc-300 leading-7">
              BookHeaven aims to provide a wide collection of books for different kinds
              of readers. From learning materials to enjoyable reads, we want users to
              find books that match their interest in one place.
            </p>
          </div>
        </div>

        <div className="bg-zinc-800 rounded-lg p-6 shadow-lg mt-8">
          <h2 className="text-2xl font-semibold text-blue-300 mb-3">
            How You Can Purchase From BookHeaven
          </h2>
          <div className="text-zinc-300 leading-8">
            <p>1. Open the website and explore the available books.</p>
            <p>2. Use the search bar to find the book you want.</p>
            <p>3. Click on a book to see its details.</p>
            <p>4. Add the selected book to your cart.</p>
            <p>5. Go to the cart page and place your order.</p>
            <p>6. Enjoy a smooth and easy book-buying experience.</p>
          </div>
        </div>

        <div className="bg-blue-500/10 border border-blue-500 rounded-lg p-6 mt-8">
          <h2 className="text-2xl font-semibold text-blue-300 mb-3">
            Our Mission
          </h2>
          <p className="text-zinc-300 leading-7">
            Our mission is to connect readers with books in a way that is simple,
            affordable, and enjoyable. BookHeaven is built to make reading more
            reachable for everyone.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;