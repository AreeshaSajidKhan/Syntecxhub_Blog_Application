const User = require("../models/User");
const jwt = require("jsonwebtoken");

var generateToken = function(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

var register = async function(req, res) {
  try {
    var name = req.body.name;
    var email = req.body.email;
    var password = req.body.password;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    var userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    var user = await User.create({
      name: name,
      email: email.toLowerCase(),
      password: password
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profileImage: user.profileImage || "",
        token: generateToken(user._id)
      });
    } else {
      res.status(400).json({ message: "Invalid user data" });
    }
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: error.message });
  }
};

var login = async function(req, res) {
  try {
    var email = req.body.email;
    var password = req.body.password;

    console.log("Login attempt for:", email);

    if (!email || !password) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    var user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      console.log("User not found:", email);
      return res.status(400).json({ message: "Invalid email or password" });
    }

    var isMatch = await user.matchPassword(password);
    console.log("Password match:", isMatch);
    
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    console.log("Login successful for:", email);
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      profileImage: user.profileImage || "",
      token: generateToken(user._id)
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: error.message });
  }
};

var getProfile = async function(req, res) {
  try {
    var user = await User.findById(req.user._id).select("-password");
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { register: register, login: login, getProfile: getProfile };