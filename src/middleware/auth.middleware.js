import User from "../models/user.model.js";
import { verifyToken } from "../../utils/auth.utils.js";

export default async function authMiddleware(req, res, next) {
  const authorization = req.headers.authorization;
  const bearerToken = authorization?.startsWith("Bearer ") ? authorization.slice(7) : null;
  const token = req.cookies?.access_token || bearerToken;

  if (!token) {
    return res.status(401).json({ message: "User not authenticated" });
  }

  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }

  try {
    const user = await User.findOne({ email: payload.sub });
    if (!user) return res.status(401).json({ message: "User not found" });
    req.user = user;
    return next();
  } catch (error) {
    return next(error);
  }
}
