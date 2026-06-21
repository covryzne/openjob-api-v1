import { Router } from "express";
import bookmarkController from "../controllers/bookmark-controller.js";
import authMiddleware from "../../../middlewares/auth.js";

// router untuk /jobs/:jobId/bookmark
const jobBookmarkRouter = Router({ mergeParams: true });

jobBookmarkRouter.post("/", authMiddleware, bookmarkController.createBookmark);
jobBookmarkRouter.get(
  "/:id",
  authMiddleware,
  bookmarkController.getBookmarkById,
);
jobBookmarkRouter.delete(
  "/",
  authMiddleware,
  bookmarkController.deleteBookmark,
);

// router untuk /bookmarks
const bookmarkRouter = Router();

bookmarkRouter.get("/", authMiddleware, bookmarkController.getAllBookmarks);

export { jobBookmarkRouter, bookmarkRouter };
