import User from "../models/userModel.js";
import bcrypt from "bcrypt";
// ======================
// SIGNUP
// ======================
export const userAuth = async (req, res) => {
  try {
    const { name, phone, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      phone,
      email,
      password: hashedPassword,
    });

    await user.save();

    res.status(201).json({
      success: true,
      message: "User registered successfully",
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
// ======================
// LOGIN
// ======================
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }

    req.session.user = {
      id: user._id,
      name: user.name,
      email: user.email,
    };

    console.log("LOGIN SESSION ID:", req.sessionID);
    console.log("LOGIN SESSION BEFORE SAVE:", req.session);
    console.log("LOGIN SESSION USER BEFORE SAVE:", req.session.user);

    req.session.save((err) => {
      if (err) {
        console.error("LOGIN SESSION SAVE ERROR:", err);
        return res.status(500).json({
          success: false,
          message: "Session Error",
        });
      }

      console.log("LOGIN SESSION ID AFTER SAVE:", req.sessionID);
      console.log("LOGIN SESSION AFTER SAVE:", req.session);
      console.log("LOGIN SESSION USER AFTER SAVE:", req.session.user);

      return res.status(200).json({
        success: true,
        message: "Login Successful",
        user: req.session.user,
      });
    });

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const checkAuth = (req, res) => {
  console.log("CHECK AUTH SESSION ID:", req.sessionID);
  console.log("CHECK AUTH SESSION:", req.session);
  console.log("CHECK AUTH SESSION USER:", req.session?.user);

  if (req.session && req.session.user) {
    return res.status(200).json({
      success: true,
      user: req.session.user,
    });
  }

  return res.status(200).json({
    success: false,
    authenticated: false,
    message: "Not authenticated",
  });
};
export const logoutUser = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({
        success: false,
      });
    }

    res.clearCookie("tailverse.sid", { path: "/" });

    res.json({
      success: true,
      message: "Logged out",
    });
  });
};
export const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    const answer = await askGemini(message);

    return res.status(200).json({
      success: true,
      answer,
    });

  } catch (error) {
    console.error("AI Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get AI response",
    });
  }
};