import userRepositories from "../../../services/users/repositories/user-repositories.js";
import applicationRepositories from "../../../services/applications/repositories/application-repositories.js";
import bookmarkRepositories from "../../../services/bookmarks/repositories/bookmark-repositories.js";
import { sendResponse } from "../../../utils/response.js";

const profileController = {
  getProfile: async (req, res, next) => {
    try {
      const userId = req.user.id;
      const user = await userRepositories.getUserById(userId);

      return sendResponse(res, {
        message: "Profile berhasil didapatkan",
        data: user,
      });
    } catch (err) {
      return next(err);
    }
  },

  getProfileApplications: async (req, res, next) => {
    try {
      const userId = req.user.id;
      const applications =
        await applicationRepositories.getApplicationsByUser(userId);

      return sendResponse(res, {
        message: "Applications berhasil didapatkan",
        data: { applications },
      });
    } catch (err) {
      return next(err);
    }
  },

  getProfileBookmarks: async (req, res, next) => {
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

export default profileController;
