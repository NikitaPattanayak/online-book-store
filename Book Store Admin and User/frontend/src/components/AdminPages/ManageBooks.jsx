import React, { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../../pages/Loader";
import { Link } from "react-router-dom";
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const ManageBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        "http://localhost:1000/api/v1/get-all-books"
      );
      setBooks(response.data.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const deleteBook = async (bookid) => {
    try {
      const deleteHeaders = {
        ...headers,
        bookid: bookid,
      };

      const response = await axios.delete(
        "http://localhost:1000/api/v1/delete-book",
        { headers: deleteHeaders }
      );

      alert(response.data.message);
      fetchBooks();
    } catch (error) {
      console.log(error);
      alert(error?.response?.data?.message || "Failed to delete book");
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen p-3 md:p-6 text-zinc-100">
      <div className="mb-6">
        <h1 className="text-3xl md:text-5xl font-bold text-white">
          Manage Books
        </h1>
        <p className="text-zinc-400 mt-2">
          View, update and delete books from your store
        </p>
      </div>

      {books.length === 0 ? (
        <div className="h-[60vh] flex flex-col items-center justify-center">
          <h2 className="text-3xl font-semibold text-zinc-500 mb-4">
            No Books Found
          </h2>
          <p className="text-zinc-400">Add books to see them here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map((item) => (
            <div
              key={item._id}
              className="bg-zinc-800 rounded-2xl p-4 border border-zinc-700 shadow-lg hover:border-blue-500 transition-all duration-300"
            >
              <div className="flex items-center justify-center bg-zinc-900 rounded-xl p-4">
                <img
                  src={item.url}
                  alt={item.title}
                  className="h-[220px] object-contain rounded"
                />
              </div>

              <div className="mt-4">
                <h2 className="text-xl font-semibold text-white line-clamp-1">
                  {item.title}
                </h2>
                <p className="text-zinc-400 mt-1">by {item.author}</p>
                <p className="text-zinc-300 mt-3 text-sm line-clamp-3">
                  {item.desc}
                </p>
                <p className="text-zinc-400 mt-2 text-sm">
                  Language: {item.language}
                </p>
                <p className="text-2xl font-bold text-white mt-3">
                  ₹ {item.price}
                </p>
              </div>

              <div className="mt-5 flex gap-3">
                <Link
                  to={`/update-book/${item._id}`}
                  className="flex-1 flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition-all duration-300"
                >
                  <FaRegEdit />
                  Update
                </Link>

                <button
                  onClick={() => deleteBook(item._id)}
                  className="flex-1 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition-all duration-300"
                >
                  <MdDelete />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageBooks;