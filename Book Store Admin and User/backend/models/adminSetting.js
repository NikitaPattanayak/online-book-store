const mongoose = require("mongoose");

const adminSettingSchema = new mongoose.Schema(
  {
    storeName: {
      type: String,
      default: "BookHeaven",
      required: true,
      trim: true,
    },

    storeAddress: {
      type: String,
      default: "Bhubaneswar, Odisha",
      required: true,
      trim: true,
    },

    codEnabled: {
      type: Boolean,
      default: true,
    },

    darkMode: {
      type: Boolean,
      default: true,
    },

    themeMode: {
      type: String,
      enum: ["dark", "light"],
      default: "dark",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("adminSetting", adminSettingSchema);