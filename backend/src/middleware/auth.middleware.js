import jwt from "jsonwebtoken";
import User from "../models/User.js";


export const protectRoute = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;

    if (!token) {
      return res.status(401).json({ message: "Unauthorized - No token provided" });
    }

    const JWT_SECRET_KEY = '2IUNEs6e4AqiR/4Z1jB8WmduvAgtBapUf2ZUaM0XWOk='; // Ideally move to .env

    // This will throw if token is invalid or expired
   console.log("JWT_SECRET_KEY used to verify:", JWT_SECRET_KEY);
console.log("Token being verified:", token);

    const decoded = jwt.verify(token, JWT_SECRET_KEY);
if(!decoded){
  return res.status(401).json({message: "Unauthorized -Invalid Token "});
}
    const user = await User.findById(decoded.userId).select("-password");

    if (!user) {
      return res.status(401).json({ message: "Unauthorized - User not found" });
    }

    req.user = user;
    next();

  } catch (error) {
   console.error("Error in protectRoute middleware:", error);
    res.status(401).json({ message: "Unauthorized - Invalid or expired token" });
  }
};
