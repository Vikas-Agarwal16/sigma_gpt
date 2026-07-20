import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  try {
    // Authorization header:
    // Bearer eyJhbGciOiJIUzI1NiIs...
    const authHeader = req.headers.authorization;

    // No Authorization header
    if (!authHeader) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    // Check Bearer format
    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Invalid authentication format",
      });
    }

    // Extract token
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Authentication token missing",
      });
    }

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Your login controller created the token using:
    //
    // jwt.sign({
    //   userId: user._id
    // })
    //
    // Therefore decoded contains:
    // {
    //   userId: "...",
    //   iat: ...,
    //   exp: ...
    // }

    req.user = {
      userId: decoded.userId,
    };

    // Allow request to continue
    next();

  } catch (error) {
    console.error(
      "Authentication Error:",
      error.message
    );

    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

export default authMiddleware;