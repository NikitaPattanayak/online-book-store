import React, { useEffect, useState } from "react";
import BookCard from "../components/Books/BookCard";
import axios from "axios";
import Loader from "./Loader";
import { useLocation } from "react-router-dom";

const AllBooks = () => {
  const [Books, setBooks] = useState();
  const location = useLocation();

  const query = new URLSearchParams(location.search).get("q");

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchBooks = async () => {
      try {
        let response;

        if (query) {
          response = await axios.get(
            `http://localhost:1000/api/v1/search-book?q=${query}`
          );
        } else {
          response = await axios.get(
            "http://localhost:1000/api/v1/get-all-books"
          );
        }

        setBooks(response.data.data || response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchBooks();
  }, [query]);

  return (
    <>
      {!Books && <Loader />}

      {Books && (
        <div className="min-h-screen px-4 sm:px-6 md:px-8 lg:px-12 py-6 md:py-8 bg-zinc-900">
          {Books.length === 0 && (
            <h1 className="text-white text-xl md:text-2xl text-center">
              No Books Found
            </h1>
          )}

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {Books.map((items, i) => (
              <BookCard
                bookid={items._id}
                image={items.url}
                title={items.title}
                author={items.author}
                price={items.price}
                key={i}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default AllBooks;