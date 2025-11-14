const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const User = require("../model/user.js");

// ✅ SIGNUP ROUTE
router.post("/signup", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password)
      return res.status(400).json({ message: "Please fill all fields!" });

    const existingUser = await User.findOne({ username });
    if (existingUser)
      return res.status(400).json({ message: "Username already exists!" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, password: hashedPassword });
    await newUser.save();

    res.status(200).json({ message: "Signup successful! 🎉" });
  } catch (error) {
    res.status(500).json({ message: "Signup failed: " + error.message });
  }
});

// ✅ LOGIN ROUTE
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password)
      return res.status(400).json({ message: "Please enter username & password!" });

    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: "User not found!" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password!" });

    res.status(200).json({ message: "Login successful! 🎉", username: user.username });
  } catch (error) {
    res.status(500).json({ message: "Login failed: " + error.message });
  }
});

module.exports = router;
