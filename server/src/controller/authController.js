const User = require("../model/userModel");
const { generateToken } = require("../auth/jwt");
const { hashPassword, comparePassword } = require("../services/hashPassword");

const signUp = async (req, res, next) => {
  try {
    const { name, email, password, age, role } = req.body;

    if (!name || !email || !password) {
      const error = new Error("Name, email, password required");
      error.statusCode = 400;
      return next(error);
    }

    const existing = await User.findOne({ email });
    if (existing) {
      const error = new Error("Email already registered");
      error.statusCode = 400;
      return next(error);
    }

    const hashed = await hashPassword(password);
    const user = await User.createUser({
      name,
      email,
      password: hashed,
      age,
      role,
    });

    const payload = {
      id: user._id,
      email: user.email,
      role: user.role,
      name: user.name,
    };

    const token = generateToken(payload);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      message: "User created successfully",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    next(err);
  }
};

const signIn = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      const error = new Error("Invalid email or password");
      error.statusCode = 400;
      return next(error);
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      const error = new Error("Invalid email or password");
      error.statusCode = 400;
      return next(error);
    }

    const payload = {
      id: user._id,
      email: user.email,
      role: user.role,
      name: user.name,
    };

    const token = generateToken(payload);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { signUp, signIn };
