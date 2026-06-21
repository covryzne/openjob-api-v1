import { v4 as uuidv4 } from "uuid";
import bookmarkRepositories from "../repositories/bookmark-repositories.js";
import { sendResponse } from "../../../utils/response.js";

const bookmarkController = {
  createBookmark: async (req, res, next) => {
    try {
      const { jobId } = req.params;
      const userId = req.user.id;
      const id = uuidv4();

      const bookmark = await bookmarkRepositories.createBookmark({
        id,
        userId,
        jobId,
      });

      return sendResponse(res, {
        code: 201,
        message: "Bookmark berhasil ditambahkan",
        data: { id: bookmark.id },
      });
    } catch (err) {
      return next(err);
    }
  },

  getBookmarkById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const bookmark = await bookmarkRepositories.getBookmarkById(id);

      return sendResponse(res, {
        message: "Bookmark berhasil didapatkan",
        data: bookmark,
      });
    } catch (err) {
      return next(err);
    }
  },

  deleteBookmark: async (req, res, next) => {
    try {
      const { jobId } = req.params;
      const userId = req.user.id;

      await bookmarkRepositories.deleteBookmarkByUserAndJob({ userId, jobId });

      return sendResponse(res, {
        message: "Bookmark berhasil dihapus",
      });
    } catch (err) {
      return next(err);
    }
  },

  getAllBookmarks: async (req, res, next) => {
    try {
      const userId = req.user.id;
      const bookmarks =
        await bookmarkRepositories.getAllBookmarksByUser(userId);

      return sendResponse(res, {
        message: "Bookmarks berhasil didapatkan",
        data: { bookmarks },
      });
    } catch (err) {
      return next(err);
    }
  },
};

export default bookmarkController;
