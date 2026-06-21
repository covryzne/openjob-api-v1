import tokenManager from "../security/token-manager.js";

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      status: "failed",
      message: "Missing or invalid authorization header",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = tokenManager.verifyAccessToken(token);
    req.user = decoded;
    return next();
  } catch (err) {
    return next(err);
  }
};

export default authMiddleware;
