import React, { useState } from "react";
import axios from "axios";

const AddBook = () => {
  const [data, setData] = useState({
    url: "",
    title: "",
    author: "",
    price: "",
    desc: "",
    language: "",
  });

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  const change = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const submit = async (e) => {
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

      const response = await axios.post(
        "http://localhost:1000/api/v1/add-book",
        data,
        { headers }
      );

      setData({
        url: "",
        title: "",
        author: "",
        price: "",
        desc: "",
        language: "",
      });

      alert(response.data.message);
    } catch (error) {
      console.log(error);
      alert(error?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen p-3 md:p-6 text-zinc-100">
      <div className="mb-6">
        <h1 className="text-3xl md:text-5xl font-bold text-white">Add Book</h1>
        <p className="text-zinc-400 mt-2">
          Add a new book to your store collection
        </p>
      </div>

      <form
        onSubmit={submit}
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
            Add Book
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddBook;