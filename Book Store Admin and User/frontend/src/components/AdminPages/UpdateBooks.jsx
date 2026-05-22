import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../../pages/Loader";

const UpdateBooks = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState({
    url: "",
    title: "",
    author: "",
    price: "",
    desc: "",
    language: "",
  });

  const [loading, setLoading] = useState(true);

  const headers = {
    bookid: id,
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchBook = async () => {
      try {
        const res = await axios.get(
          `http://localhost:1000/api/v1/get-book-by-id/${id}`
        );

        setData({
          url: res.data.data.url,
          title: res.data.data.title,
          author: res.data.data.author,
          price: res.data.data.price,
          desc: res.data.data.desc,
          language: res.data.data.language,
        });
      } catch (error) {
        console.log(error);
        alert("Failed to fetch book details");
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  const change = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const update = async (e) => {
    e.preventDefault();

    try {
      if (
        data.url === "" ||
        data.title === "" ||
        data.author === "" ||
        data.price === "" ||
        data.desc === "" ||
        data.language === ""
      ) {
        alert("All fields are required");
        return;
      }

      const response = await axios.put(
        "http://localhost:1000/api/v1/update-book",
        data,
        { headers }
      );

      alert(response.data.message);
      navigate(`/view-book-details/${id}`);
    } catch (error) {
      console.log(error);
      alert(error?.response?.data?.message || "Something went wrong");
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen p-3 md:p-6 bg-zinc-900 text-zinc-100">
      <div className="mb-6">
        <h1 className="text-3xl md:text-5xl font-bold text-white">
          Update Book
        </h1>
        <p className="text-zinc-400 mt-2">
          Edit book information and save changes
        </p>
      </div>

      <form
        onSubmit={update}
        className="bg-zinc-800 rounded-2xl p-4 md:p-6 shadow-lg border border-zinc-700"
      >
        <div>
          <label className="text-zinc-400 text-sm">Book Image URL</label>
          <input
            type="text"
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-3 rounded-lg outline-none border border-zinc-700 focus:border-blue-500"
            placeholder="Enter image URL"
            name="url"
            value={data.url}
            onChange={change}
          />
        </div>

        <div className="mt-4">
          <label className="text-zinc-400 text-sm">Book Title</label>
          <input
            type="text"
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-3 rounded-lg outline-none border border-zinc-700 focus:border-blue-500"
            placeholder="Enter book title"
            name="title"
            value={data.title}
            onChange={change}
          />
        </div>

        <div className="mt-4">
          <label className="text-zinc-400 text-sm">Author Name</label>
          <input
            type="text"
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-3 rounded-lg outline-none border border-zinc-700 focus:border-blue-500"
            placeholder="Enter author name"
            name="author"
            value={data.author}
            onChange={change}
          />
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-zinc-400 text-sm">Language</label>
            <input
              type="text"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-3 rounded-lg outline-none border border-zinc-700 focus:border-blue-500"
              placeholder="Enter language"
              name="language"
              value={data.language}
              onChange={change}
            />
          </div>

          <div>
            <label className="text-zinc-400 text-sm">Price</label>
            <input
              type="number"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-3 rounded-lg outline-none border border-zinc-700 focus:border-blue-500"
              placeholder="Enter price"
              name="price"
              value={data.price}
              onChange={change}
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="text-zinc-400 text-sm">Description</label>
          <textarea
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-3 rounded-lg outline-none border border-zinc-700 focus:border-blue-500"
            rows="6"
            placeholder="Enter book description"
            name="desc"
            value={data.desc}
            onChange={change}
          />
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            className="px-6 bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-600 transition-all duration-300"
          >
            Update Book
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateBooks;