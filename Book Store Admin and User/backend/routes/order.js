const router = require("express").Router();
const User = require("../models/user");
const authenticateToken = require("./userAuth");
const Book = require("../models/book");
const Order = require("../models/order");

//place order
router.post("/place-order", authenticateToken, async (req, res) => {
  try {
    const { id } = req.headers;
    const { order, paymentMethod } = req.body;

    for (const orderData of order) {
      const newOrder = new Order({
        user: id,
        book: orderData._id,
        paymentMethod: paymentMethod || "COD",
      });

      const orderDataFromDb = await newOrder.save();

      await User.findByIdAndUpdate(id, {
        $push: { orders: orderDataFromDb._id },
      });

      await User.findByIdAndUpdate(id, {
        $pull: { cart: orderData._id },
      });
    }

    return res.json({
      status: "Success",
      message: "Order Placed Successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "An error occurred" });
  }
});

//get order history of particular user
router.get("/get-order-history", authenticateToken, async (req, res) => {
  try {
    const { id } = req.headers;

    const userData = await User.findById(id).populate({
      path: "orders",
      populate: { path: "book" },
    });

    const ordersData = userData.orders.reverse();

    return res.json({
      status: "Success",
      data: ordersData,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "An error occurred" });
  }
});

//get orders count
router.get("/get-orders-count", authenticateToken, async (req, res) => {
  try {
    const count = await Order.countDocuments();

    return res.json({
      status: "Success",
      count: count,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "An error occurred" });
  }
});

//get total sales
router.get("/get-total-sales", authenticateToken, async (req, res) => {
  try {
    const orders = await Order.find().populate("book");

    let totalSales = 0;

    orders.forEach((item) => {
      if (item.book && item.book.price) {
        totalSales += item.book.price;
      }
    });

    return res.json({
      status: "Success",
      totalSales: totalSales,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "An error occurred" });
  }
});

//get recent orders
router.get("/get-recent-orders", authenticateToken, async (req, res) => {
  try {
    const recentOrders = await Order.find()
      .populate("book")
      .populate("user")
      .sort({ createdAt: -1 })
      .limit(5);

    return res.json({
      status: "Success",
      data: recentOrders,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "An error occurred" });
  }
});

//get-all-orders ---admin
router.get("/get-all-orders", authenticateToken, async (req, res) => {
  try {
    const userData = await Order.find()
      .populate({
        path: "book",
      })
      .populate({
        path: "user",
      })
      .sort({ createdAt: -1 });

    return res.json({
      status: "Success",
      data: userData,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "An error occurred" });
  }
});

//update order --admin
router.put("/update-status/:id", authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    await Order.findByIdAndUpdate(id, { status: req.body.status });

    return res.json({
      status: "Success",
      message: "Status Updated Successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "An error occurred" });
  }
});

module.exports = router;