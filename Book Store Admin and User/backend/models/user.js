const mongoose = require("mongoose");

const user = new mongoose.Schema(
  {
    username: {
      type: String,
      unique: true,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    buildingNo: {
      type: String,
      required: true,
      match: [
        /^[A-Za-z0-9\s,./-]+$/,
        "Building No can contain letters and numbers",
      ],
    },

    streetNo: {
      type: String,
      required: true,
      match: [
        /^[A-Za-z0-9\s,./-]+$/,
        "Street No can contain letters and numbers",
      ],
    },

    pincode: {
      type: String,
      required: true,
      match: [/^\d{6}$/, "Pincode must be exactly 6 digits"],
    },

    avatar: {
      type: String,
      default: "https://cdn-icons-png.flaticon.com/128/3177/3177440.png",
    },

    role: {
      type: String,
      default: "user",
      enum: ["user", "admin"],
    },

    favourite: [
      {
        type: mongoose.Types.ObjectId,
        ref: "books",
      },
    ],

    cart: [
      {
        type: mongoose.Types.ObjectId,
        ref: "books",
      },
    ],

    orders: [
      {
        type: mongoose.Types.ObjectId,
        ref: "order",
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("user", user);