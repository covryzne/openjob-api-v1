import jwt from "jsonwebtoken";
import { AuthenticationError } from "../exceptions/index.js";

const tokenManager = {
  generateAccessToken: (payload) =>
    jwt.sign(payload, process.env.ACCESS_TOKEN_KEY, {
      expiresIn: "3h",
    }),

  generateRefreshToken: (payload) =>
    jwt.sign(payload, process.env.REFRESH_TOKEN_KEY),

  verifyRefreshToken: (token) => {
    try {
      return jwt.verify(token, process.env.REFRESH_TOKEN_KEY);
    } catch {
      throw new AuthenticationError("Refresh token tidak valid");
    }
  },

  verifyAccessToken: (token) => {
    try {
      return jwt.verify(token, process.env.ACCESS_TOKEN_KEY);
    } catch {
      throw new AuthenticationError("Access token tidak valid");
    }
  },
};

export default tokenManager;
