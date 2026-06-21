import { v4 as uuidv4 } from "uuid";
import categoryRepositories from "../repositories/category-repositories.js";
import { sendResponse } from "../../../utils/response.js";

const categoryController = {
  createCategory: async (req, res, next) => {
    try {
      const { name } = req.body;
      const id = uuidv4();

      const category = await categoryRepositories.createCategory({ id, name });

      return sendResponse(res, {
        code: 201,
        message: "Category berhasil dibuat",
        data: { id: category.id },
      });
    } catch (err) {
      return next(err);
    }
  },

  getAllCategories: async (req, res, next) => {
    try {
      const categories = await categoryRepositories.getAllCategories();

      return sendResponse(res, {
        message: "Categories berhasil didapatkan",
        data: { categories },
      });
    } catch (err) {
      return next(err);
    }
  },

  getCategoryById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const category = await categoryRepositories.getCategoryById(id);

      return sendResponse(res, {
        message: "Category berhasil didapatkan",
        data: category,
      });
    } catch (err) {
      return next(err);
    }
  },

  updateCategory: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { name } = req.body;

      await categoryRepositories.updateCategory(id, { name });

      return sendResponse(res, {
        message: "Category berhasil diperbarui",
      });
    } catch (err) {
      return next(err);
    }
  },

  deleteCategory: async (req, res, next) => {
    try {
      const { id } = req.params;

      await categoryRepositories.deleteCategory(id);

      return sendResponse(res, {
        message: "Category berhasil dihapus",
      });
    } catch (err) {
      return next(err);
    }
  },
};

export default categoryController;
