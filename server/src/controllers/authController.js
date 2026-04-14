import bcrypt from "bcryptjs";
import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import { signToken } from "../utils/jwt.js";
import { assert, isValidRollNumber } from "../utils/validation.js";
import { logActivity } from "../services/activityService.js";

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  rollNumber: user.rollNumber,
  role: user.role,
  createdAt: user.createdAt,
});

export const signup = asyncHandler(async (req, res) => {
  const { name, rollNumber, password, confirmPassword } = req.body;

  assert(name?.trim(), "Full name is required");
  assert(isValidRollNumber(rollNumber), "Invalid college roll number format");
  assert(password?.length >= 6, "Password must be at least 6 characters");
  assert(password === confirmPassword, "Passwords do not match");

  const existingUser = await User.findOne({ rollNumber });
  assert(!existingUser, "Roll number already registered", 409);

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name: name.trim(),
    rollNumber,
    password: hashedPassword,
  });

  await logActivity({
    actor: user._id,
    action: "signup",
    details: `New student registered with roll number ${rollNumber}`,
  });

  const token = signToken({ id: user._id, role: user.role });

  res.status(201).json({
    token,
    user: sanitizeUser(user),
  });
});

export const login = asyncHandler(async (req, res) => {
  const { rollNumber, password } = req.body;

  assert(isValidRollNumber(rollNumber), "Invalid college roll number format");
  assert(password, "Password is required");

  const user = await User.findOne({ rollNumber });
  assert(user, "Invalid credentials", 401);

  const isPasswordValid = await bcrypt.compare(password, user.password);
  assert(isPasswordValid, "Invalid credentials", 401);

  await logActivity({
    actor: user._id,
    action: "login",
    details: `${user.rollNumber} logged in`,
  });

  const token = signToken({ id: user._id, role: user.role });

  res.json({
    token,
    user: sanitizeUser(user),
  });
});

export const getProfile = asyncHandler(async (req, res) => {
  res.json({ user: sanitizeUser(req.user) });
});
