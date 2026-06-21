import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import userRepositories from "../repositories/user-repositories.js";
import { sendResponse } from "../../../utils/response.js";
import { InvariantError } from "../../../exceptions/index.js";

const userController = {
  register: async (req, res, next) => {
    try {
      const { name, email, password, role } = req.body;

      // cek email duplikat
      const existing = await userRepositories.getUserByEmail(email);
      if (existing) {
        throw new InvariantError("Email sudah terdaftar");
      }

      const id = uuidv4();
      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await userRepositories.createUser({
        id,
        name,
        email,
        password: hashedPassword,
        role: role || "user",
      });

      return sendResponse(res, {
        code: 201,
        message: "User berhasil didaftarkan",
        data: { id: user.id },
      });
    } catch (err) {
      return next(err);
    }
  },

  getUserById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const user = await userRepositories.getUserById(id);

      return sendResponse(res, {
        message: "User berhasil ditemukan",
        data: user,
      });
    } catch (err) {
      return next(err);
    }
  },
};

export default userController;
