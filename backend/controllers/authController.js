const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Generate JWT Token
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRY }
  );
};

// @route   POST /auth/register
// @desc    Register a user
exports.register = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;

    // Validation
    if (!name || !email || !password || !phone) {
      return res.status(400).json({ msg: "Please provide all required fields" });
    }

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ msg: "User already exists" });
    }

    // Create new user
    user = new User({
      name,
      email,
      phone,
      password,
      role: role || "buyer",
    });

    await user.save();

    const token = generateToken(user);

    res.status(201).json({
      msg: "User registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error: " + error.message });
  }
};

// @route   POST /auth/login
// @desc    Login a user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ msg: "Please provide email and password" });
    }

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ msg: "Invalid credentials" });
    }

    // Check password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ msg: "Invalid credentials" });
    }

    const token = generateToken(user);

    res.json({
      msg: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error: " + error.message });
  }
};

// @route   GET /auth/google/callback
// @desc    Google OAuth callback
exports.googleCallback = async (req, res) => {
  try {
    const user = req.user;
    const token = generateToken(user);

    // Redirect to frontend with token
    res.redirect(
      `${process.env.FRONTEND_URL}/auth-callback?token=${token}&phone=${user.phone || ""}`
    );
  } catch (error) {
    res.status(500).json({ msg: "Server error: " + error.message });
  }
};

// @route   POST /auth/update-phone
// @desc    Update phone number (for Google users)
exports.updatePhone = async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({ msg: "Please provide phone number" });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { phone },
      { new: true }
    );

    res.json({
      msg: "Phone number updated",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error: " + error.message });
  }
};

// @route   GET /auth/me
// @desc    Get current user
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user);
  } catch (error) {
    res.status(500).json({ msg: "Server error: " + error.message });
  }
};
