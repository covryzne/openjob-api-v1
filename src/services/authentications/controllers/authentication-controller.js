import bcrypt from "bcrypt";
import userRepositories from "../../users/repositories/user-repositories.js";
import authenticationRepositories from "../repositories/authentication-repositories.js";
import tokenManager from "../../../security/token-manager.js";
import { sendResponse } from "../../../utils/response.js";
import { AuthenticationError } from "../../../exceptions/index.js";

const authenticationController = {
  login: async (req, res, next) => {
    try {
      const { email, password } = req.body;

      // cek email ada tidak
      const user = await userRepositories.getUserByEmail(email);
      if (!user) {
        throw new AuthenticationError("Email atau password salah");
      }

      // cek password
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        throw new AuthenticationError("Email atau password salah");
      }

      // generate token
      const payload = { id: user.id };
      const accessToken = tokenManager.generateAccessToken(payload);
      const refreshToken = tokenManager.generateRefreshToken(payload);

      // simpan refresh token ke DB
      await authenticationRepositories.saveRefreshToken(refreshToken);

      return sendResponse(res, {
        code: 200,
        message: "Login berhasil",
        data: { accessToken, refreshToken },
      });
    } catch (err) {
      return next(err);
    }
  },

  refresh: async (req, res, next) => {
    try {
      const { refreshToken } = req.body;

      // cek token ada di DB
      await authenticationRepositories.verifyRefreshToken(refreshToken);

      // cek signature token valid
      const decoded = tokenManager.verifyRefreshToken(refreshToken);

      // generate access token baru
      const accessToken = tokenManager.generateAccessToken({ id: decoded.id });

      return sendResponse(res, {
        message: "Access token berhasil diperbarui",
        data: { accessToken },
      });
    } catch (err) {
      return next(err);
    }
  },

  logout: async (req, res, next) => {
    try {
      const { refreshToken } = req.body;

      // cek token ada di DB dulu
      await authenticationRepositories.verifyRefreshToken(refreshToken);

      // hapus dari DB
      await authenticationRepositories.deleteRefreshToken(refreshToken);

      return sendResponse(res, {
        message: "Logout berhasil",
      });
    } catch (err) {
      return next(err);
    }
  },
};

export default authenticationController;
