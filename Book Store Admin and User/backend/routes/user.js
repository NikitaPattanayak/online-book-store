console.log("USER ROUTES LOADED");
const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const authenticateToken = require("./userAuth");

// SIGN UP
router.post("/sign-up", async (req, res) => {
  try {
    const { username, email, password, buildingNo, streetNo, pincode } = req.body;

    if (!username || !email || !password || !buildingNo || !streetNo || !pincode) {
      return res.status(400).json({
        status: "Error",
        message: "All fields are required",
      });
    }

    if (username.length < 4) {
      return res.status(400).json({
        status: "Error",
        message: "Username must be at least 4 characters",
      });
    }

    const usernameRegex = /^[A-Za-z]+$/;
    if (!usernameRegex.test(username)) {
      return res.status(400).json({
        status: "Error",
        message: "Username must contain only letters",
      });
    }

    const emailRegex =
      /^[A-Za-z][A-Za-z0-9._%+-]*@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        status: "Error",
        message: "Invalid email",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        status: "Error",
        message: "Password must be at least 6 characters",
      });
    }

    const addressFieldRegex = /^[A-Za-z0-9\s,./-]+$/;

    if (!addressFieldRegex.test(buildingNo)) {
      return res.status(400).json({
        status: "Error",
        message: "Building No can contain letters, numbers and basic symbols only",
      });
    }

    if (!addressFieldRegex.test(streetNo)) {
      return res.status(400).json({
        status: "Error",
        message: "Street No can contain letters, numbers and basic symbols only",
      });
    }

    const pincodeRegex = /^\d{6}$/;
    if (!pincodeRegex.test(pincode)) {
      return res.status(400).json({
        status: "Error",
        message: "Pincode must be exactly 6 numeric digits",
      });
    }

    const usernameExists = await User.findOne({ username });
    const emailExists = await User.findOne({ email });

    if (usernameExists || emailExists) {
      return res.status(400).json({
        status: "Error",
        message: usernameExists
          ? "Username already exists"
          : "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      email,
      password: hashedPassword,
      buildingNo,
      streetNo,
      pincode,
    });

    await user.save();

    return res.status(201).json({
      status: "Success",
      message: "Signup successful",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: "Error",
      message: "Internal server error",
    });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { login, password } = req.body;

    if (!login || !password) {
      return res.status(400).json({
        status: "Error",
        message: "All fields are required",
      });
    }

    const existingUser = await User.findOne({
      $or: [{ username: login.trim() }, { email: login.trim() }],
    });

    if (!existingUser) {
      return res.status(400).json({
        status: "Error",
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, existingUser.password);

    if (!isMatch) {
      return res.status(400).json({
        status: "Error",
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      { id: existingUser._id, role: existingUser.role },
      "bookStore123",
      { expiresIn: "30d" }
    );

    return res.status(200).json({
      status: "Success",
      message: "Login successful",
      id: existingUser._id,
      role: existingUser.role,
      token,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: "Error",
      message: "Internal server error",
    });
  }
});

// GET USERS COUNT
router.get("/get-users-count", authenticateToken, async (req, res) => {
  try {
    const count = await User.countDocuments({ role: "user" });

    return res.status(200).json({
      status: "Success",
      count: count,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: "Error",
      message: "Internal server error",
    });
  }
});

// GET USER INFO
router.get("/get-user-information", authenticateToken, async (req, res) => {
  try {
    const { id } = req.headers;

    const user = await User.findById(id).select("-password");

    if (!user) {
      return res.status(404).json({
        status: "Error",
        message: "User not found",
      });
    }

    return res.status(200).json({
      status: "Success",
      data: user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: "Error",
      message: "Internal server error",
    });
  }
});

// CHANGE PASSWORD
router.put("/change-password", authenticateToken, async (req, res) => {
  try {
    const { id } = req.headers;
    const { currentPassword, newPassword, confirmPassword } = req.body;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({
        status: "Error",
        message: "All password fields are required",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        status: "Error",
        message: "New password must be at least 6 characters",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        status: "Error",
        message: "New password and confirm password do not match",
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        status: "Error",
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      return res.status(400).json({
        status: "Error",
        message: "Current password is incorrect",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await User.findByIdAndUpdate(id, {
      password: hashedPassword,
    });

    return res.status(200).json({
      status: "Success",
      message: "Password changed successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: "Error",
      message: "Internal server error",
    });
  }
});

// UPDATE USER ADDRESS
router.put("/update-user-address", authenticateToken, async (req, res) => {
  try {
    const { id } = req.headers;
    const { buildingNo, streetNo, pincode } = req.body;

    if (!buildingNo || !streetNo || !pincode) {
      return res.status(400).json({
        status: "Error",
        message: "All address fields are required",
      });
    }

    const addressFieldRegex = /^[A-Za-z0-9\s,./-]+$/;
    const pincodeRegex = /^\d{6}$/;

    if (!addressFieldRegex.test(buildingNo)) {
      return res.status(400).json({
        status: "Error",
        message: "Building No can contain letters, numbers and basic symbols only",
      });
    }

    if (!addressFieldRegex.test(streetNo)) {
      return res.status(400).json({
        status: "Error",
        message: "Street No can contain letters, numbers and basic symbols only",
      });
    }

    if (!pincodeRegex.test(pincode)) {
      return res.status(400).json({
        status: "Error",
        message: "Pincode must be exactly 6 numeric digits",
      });
    }

    await User.findByIdAndUpdate(id, {
      buildingNo,
      streetNo,
      pincode,
    });

    return res.status(200).json({
      status: "Success",
      message: "Address updated successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: "Error",
      message: "Internal server error",
    });
  }
});

module.exports = router;