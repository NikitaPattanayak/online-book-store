import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const BookCard = ({ image, title, author, price, bookid, fav }) => {
  const headers = {
    bookid: bookid,
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  const removeFromFavourite = async () => {
    try {
      const response = await axios.put(
        "http://localhost:1000/api/v1/remove-from-favourite",
        {},
        { headers }
      );
      alert(response.data.message);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full bg-zinc-800 text-zinc-100 rounded-lg p-3 sm:p-4">
      <Link to={`/view-book-details/${bookid}`}>
        <div className="w-full h-44 sm:h-48 md:h-52 flex items-center justify-center bg-zinc-900 rounded-md overflow-hidden">
          <img
            src={image}
            alt="book"
            className="max-h-full max-w-full object-contain"
          />
        </div>

        <h1 className="mt-3 text-lg sm:text-xl font-semibold line-clamp-2">
          {title}
        </h1>

        <p className="mt-2 text-sm sm:text-base text-zinc-400 font-medium line-clamp-1">
          by {author}
        </p>

        <p className="mt-2 text-zinc-200 font-semibold text-lg sm:text-xl">
          ₹ {price}
        </p>
      </Link>

      {fav === true && (
        <button
          className="mt-4 bg-red-100 w-full rounded text-red-600 py-2 font-semibold hover:bg-red-200 transition-all duration-300 text-sm sm:text-base"
          onClick={removeFromFavourite}
        >
          Remove from favourites
        </button>
      )}
    </div>
  );
};

export default BookCard;