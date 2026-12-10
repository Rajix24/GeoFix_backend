import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import { clearToken, setToken } from "../../utils/auth.utils.js";

export async function registerUser(req, res) {
  try {
    const { first_name, last_name, email, password, role } = req.body ?? {};
    if (![first_name, last_name, email, password, role].every((value) => typeof value === "string" && value.trim())) {
      return res.status(400).json({ message: "first_name, last_name, email, and password are required" });
    }                   

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) return res.status(409).json({ message: "User already exists" });

    const user = await User.create({
      first_name: first_name.trim(),
      last_name: last_name.trim(),
      email: normalizedEmail,
      password: await bcrypt.hash(password, 12),
      role: role
    });
    const token = setToken(user, res);
    return res.status(201).json({
      message: "User registered",
      user: { id: user.id, first_name: user.first_name, last_name: user.last_name, email: user.email, role: user.role },
      token,
    });
  } catch (error) {
    if (error?.code === 11000) return res.status(409).json({ message: "User already exists" });
    console.error(error);
    return res.status(500).json({ message: "Server error", error: error});
  }
}

export async function loginUser(req, res) {
  try {
    const { email, password } = req.body ?? {};
    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Wrong email or password" });
    }
    if (!user.isActive) return res.status(403).json({ message: "Account is inactive" });

    const token = setToken(user, res);
    // token  if some problem  happen in the cookies httpOnly
    console.log(token)
    return res.json({
      message: "Successful login",
      user: { id: user.id, first_name: user.first_name, last_name: user.last_name, email: user.email, role: user.role },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
}

export function checkAuth(req, res) {
  return res.json({ authorization: true, user: req.user });
}

export function logoutUser(_req, res) {
  clearToken(res);
  return res.json({ message: "Logged out" });
}

