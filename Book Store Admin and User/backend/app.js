require("dotenv").config();

console.log("APP RUNNING");
const express = require("express");
const app = express();
const cors = require("cors");

const user = require("./routes/user");
const book = require("./routes/book");
const cart = require("./routes/cart");
const fav = require("./routes/favourite");
const order = require("./routes/order");
const payment = require("./routes/payment");
const adminSetting = require("./routes/adminSetting");

const PORT = process.env.PORT || 1000;

app.use(cors());
app.use(express.json());

// Connection
require("./conn/conn");

// Calling Routes
app.use("/api/v1", user);
app.use("/api/v1", book);
app.use("/api/v1", cart);
app.use("/api/v1", fav);
app.use("/api/v1", order);
app.use("/api/v1", payment);
app.use("/api/v1", adminSetting);

// SERVER
app.listen(PORT, () => {
  console.log(`Server Started at PORT : ${PORT} `);
});