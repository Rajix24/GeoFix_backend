import jwt from "jsonwebtoken";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.COOKIE_SECURE === "true",
  sameSite: "lax",
  path: "/",
};

export function setToken(user, res) {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not configured");
  const token = jwt.sign({ sub: user.email }, process.env.JWT_SECRET, {
    expiresIn: "30m",
  });
  res.cookie("access_token", token, { ...cookieOptions, maxAge: 30 * 60 * 1000 });
  return token;
}

export function verifyToken(token) {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not configured");
  return jwt.verify(token, process.env.JWT_SECRET);
}

export function clearToken(res) {
  res.clearCookie("access_token", cookieOptions);
}
