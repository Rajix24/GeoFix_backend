import bcrypt from "bcrypt";
import UserService from "../services/user.service.js";

const isAdmin = (user) => user.role === "admin";
const canManageUser = (requestUser, targetEmail) =>
  isAdmin(requestUser) || requestUser.email === targetEmail.trim().toLowerCase();

class UserController {
  async createUser(req, res) {
    if (!isAdmin(req.user)) {
      return res.status(403).json({ message: "Admin access required" });
    }

    const { first_name, last_name, email, password } = req.body ?? {};
    if (![first_name, last_name, email, password].every((value) => typeof value === "string" && value.trim())) {
      return res.status(400).json({ message: "first_name, last_name, email, and password are required" });
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      return res.status(400).json({ message: "email must be valid" });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: "password must be at least 8 characters" });
    }

    try {
      const user = await UserService.createUser({
        first_name: first_name.trim(),
        last_name: last_name.trim(),
        email: email.trim().toLowerCase(),
        password: await bcrypt.hash(password, 12),
      });
      return res.status(201).json({
        message: "User created",
        user: {
          id: user.id,
          first_name: user.first_name,
          last_name: user.last_name,
          email: user.email,
          role: user.role,
          isActive: user.isActive,
        },
      });
    } catch (error) {
      if (error?.code === 11000) return res.status(409).json({ message: "User already exists" });
      console.error(error);
      return res.status(500).json({ message: "Could not create user" });
    }
  }

  async getAll(req, res) {
    if (!isAdmin(req.user)) {
      return res.status(403).json({ message: "Admin access required" });
    }
    try {
      const users = await UserService.getAllUsers();
      return res.json(users);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Could not retrieve users" });
    }
  }

  async getOneUser(req, res) {
    if (!canManageUser(req.user, req.params.email)) {
      return res.status(403).json({ message: "You cannot access this user" });
    }
    try {
      const user = await UserService.getOne(req.params.email);
      if (!user) return res.status(404).json({ message: "User not found" });
      return res.json(user);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Could not retrieve user" });
    }
  }

  async updateUser(req, res) {
    if (!canManageUser(req.user, req.params.email)) {
      return res.status(403).json({ message: "You cannot update this user" });
    }
    const { first_name, last_name } = req.body ?? {};
    const updates = {};
    if (first_name !== undefined) {
      if (typeof first_name !== "string" || !first_name.trim()) {
        return res.status(400).json({ message: "first_name must be a non-empty string" });
      }
      updates.first_name = first_name.trim();
    }
    if (last_name !== undefined) {
      if (typeof last_name !== "string" || !last_name.trim()) {
        return res.status(400).json({ message: "last_name must be a non-empty string" });
      }
      updates.last_name = last_name.trim();
    }
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "Provide first_name or last_name to update" });
    }

    try {
      const user = await UserService.updateUserInfo(req.params.email, updates);
      if (!user) return res.status(404).json({ message: "User not found" });
      return res.json(user);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Could not update user" });
    }
  }

  async deleteUser(req, res) {
    if (!isAdmin(req.user)) {
      return res.status(403).json({ message: "Admin access required" });
    }
    try {
      const deleted = await UserService.deleteUser(req.params.email);
      if (!deleted) return res.status(404).json({ message: "User not found" });
      return res.status(204).end();
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Could not delete user" });
    }
  }
}

export default new UserController();
