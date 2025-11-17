import jwt from "jsonwebtoken";

export const protectRoute = async (req, res, next) => {
  try {
    let token = null;

    // First try Authorization header (for production cross-domain)
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.substring(7); // Remove 'Bearer ' prefix
    }
    // Fallback to cookies (for local development)
    else if (req.cookies.jwt) {