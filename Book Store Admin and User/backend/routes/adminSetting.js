const router = require("express").Router();
const authenticateToken = require("./userAuth");
const AdminSetting = require("../models/adminSetting");

// GET ADMIN SETTINGS
router.get("/get-admin-settings", authenticateToken, async (req, res) => {
  try {
    let settings = await AdminSetting.findOne();

    if (!settings) {
      settings = new AdminSetting({
        storeName: "BookHeaven",
        storeAddress: "Bhubaneswar, Odisha",
        codEnabled: true,
        darkMode: true,
        themeMode: "dark",
      });

      await settings.save();
    }

    return res.status(200).json({
      status: "Success",
      data: settings,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: "Error",
      message: "Internal server error",
    });
  }
});

// UPDATE ADMIN SETTINGS
router.put("/update-admin-settings", authenticateToken, async (req, res) => {
  try {
    const {
      storeName,
      storeAddress,
      codEnabled,
      darkMode,
      themeMode,
    } = req.body;

    let settings = await AdminSetting.findOne();

    if (!settings) {
      settings = new AdminSetting();
    }

    if (storeName !== undefined) settings.storeName = storeName;
    if (storeAddress !== undefined) settings.storeAddress = storeAddress;
    if (codEnabled !== undefined) settings.codEnabled = codEnabled;
    if (darkMode !== undefined) settings.darkMode = darkMode;
    if (themeMode !== undefined) settings.themeMode = themeMode;

    await settings.save();

    return res.status(200).json({
      status: "Success",
      message: "Admin settings updated successfully",
      data: settings,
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