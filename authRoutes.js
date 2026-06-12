const express = require("express");
console.log("🔥 authRoutes loaded");
const bcrypt = require("bcryptjs");

const User = require("../models/User");

const router = express.Router();
router.get("/test", (req, res) => {
  res.json({
    message: "Auth route working"
  });
});

router.get("/test", (req, res) => {
  res.json({ message: "Auth route working" });
});
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
    });

    await user.save();

    res.json({
      message: "User Registered Successfully",
    });
  } catch (error) {
    res.status(500).json(error);
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({
        message: "User Not Found",
      });
    }

    const match =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!match) {
      return res.json({
        message: "Wrong Password",
      });
    }

    res.json({
      message: "Login Successful",
    });
  } catch (error) {
    res.status(500).json(error);
  }
});
console.log("Registered routes:");
router.stack.forEach((r) => {
  if (r.route) {
    console.log(
      Object.keys(r.route.methods),
      r.route.path
    );
  }
});
module.exports = router;