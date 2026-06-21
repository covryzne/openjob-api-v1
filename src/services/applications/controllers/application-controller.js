import { v4 as uuidv4 } from "uuid";
import applicationRepositories from "../repositories/application-repositories.js";
import { sendResponse } from "../../../utils/response.js";

const applicationController = {
  createApplication: async (req, res, next) => {
    try {
      const { job_id, cover_letter } = req.body;
      const userId = req.user.id;
      const id = uuidv4();

      const application = await applicationRepositories.createApplication({
        id,
        userId,
        jobId: job_id,
        coverLetter: cover_letter,
      });

      return sendResponse(res, {
        code: 201,
        message: "Lamaran berhasil dikirim",
        data: { id: application.id },
      });
    } catch (err) {
      return next(err);
    }
  },

  getAllApplications: async (req, res, next) => {
    try {
      const applications = await applicationRepositories.getAllApplications();

      return sendResponse(res, {
        message: "Applications berhasil didapatkan",
        data: { applications },
      });
    } catch (err) {
      return next(err);
    }
  },

  getApplicationById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const application = await applicationRepositories.getApplicationById(id);

      return sendResponse(res, {
        message: "Application berhasil didapatkan",
        data: application,
      });
    } catch (err) {
      return next(err);
    }
  },

  getApplicationsByUser: async (req, res, next) => {
    try {
      const { userId } = req.params;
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

  getApplicationsByJob: async (req, res, next) => {
    try {
      const { jobId } = req.params;
      const applications =
        await applicationRepositories.getApplicationsByJob(jobId);

      return sendResponse(res, {
        message: "Applications berhasil didapatkan",
        data: { applications },
      });
    } catch (err) {
      return next(err);
    }
  },

  updateApplicationStatus: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      await applicationRepositories.updateApplicationStatus(id, { status });

      return sendResponse(res, {
        message: "Status lamaran berhasil diperbarui",
      });
    } catch (err) {
      return next(err);
    }
  },

  deleteApplication: async (req, res, next) => {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      await applicationRepositories.verifyApplicationOwner(id, userId);
      await applicationRepositories.deleteApplication(id);

      return sendResponse(res, {
        message: "Lamaran berhasil dihapus",
      });
    } catch (err) {
      return next(err);
    }
  },
};

export default applicationController;
