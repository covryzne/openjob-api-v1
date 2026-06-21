import { v4 as uuidv4 } from "uuid";
import jobRepositories from "../repositories/job-repositories.js";
import { sendResponse } from "../../../utils/response.js";

const jobController = {
  createJob: async (req, res, next) => {
    try {
      const {
        company_id,
        category_id,
        title,
        description,
        job_type,
        experience_level,
        location_type,
        location_city,
        salary_min,
        salary_max,
        is_salary_visible,
        status,
      } = req.body;

      const userId = req.user.id;
      const id = uuidv4();

      // verifikasi user adalah owner company
      (await jobRepositories.verifyJobOwner) ? null : null;

      const job = await jobRepositories.createJob({
        id,
        company_id,
        category_id,
        title,
        description,
        job_type,
        experience_level,
        location_type,
        location_city,
        salary_min,
        salary_max,
        is_salary_visible: is_salary_visible ?? true,
        status: status ?? "open",
      });

      return sendResponse(res, {
        code: 201,
        message: "Job berhasil dibuat",
        data: { id: job.id },
      });
    } catch (err) {
      return next(err);
    }
  },

  getAllJobs: async (req, res, next) => {
    try {
      const { title, "company-name": companyName } = req.query;

      const jobs = await jobRepositories.getAllJobs({ title, companyName });

      return sendResponse(res, {
        message: "Jobs berhasil didapatkan",
        data: { jobs },
      });
    } catch (err) {
      return next(err);
    }
  },

  getJobById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const job = await jobRepositories.getJobById(id);

      return sendResponse(res, {
        message: "Job berhasil didapatkan",
        data: job,
      });
    } catch (err) {
      return next(err);
    }
  },

  getJobsByCompany: async (req, res, next) => {
    try {
      const { companyId } = req.params;
      const jobs = await jobRepositories.getJobsByCompany(companyId);

      return sendResponse(res, {
        message: "Jobs berhasil didapatkan",
        data: { jobs }, // wrap!
      });
    } catch (err) {
      return next(err);
    }
  },

  getJobsByCategory: async (req, res, next) => {
    try {
      const { categoryId } = req.params;
      const jobs = await jobRepositories.getJobsByCategory(categoryId);

      return sendResponse(res, {
        message: "Jobs berhasil didapatkan",
        data: { jobs }, // wrap!
      });
    } catch (err) {
      return next(err);
    }
  },

  updateJob: async (req, res, next) => {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      await jobRepositories.verifyJobOwner(id, userId);

      const {
        company_id,
        category_id,
        title,
        description,
        job_type,
        experience_level,
        location_type,
        location_city,
        salary_min,
        salary_max,
        is_salary_visible,
        status,
      } = req.body;

      await jobRepositories.updateJob(id, {
        company_id,
        category_id,
        title,
        description,
        job_type,
        experience_level,
        location_type,
        location_city,
        salary_min,
        salary_max,
        is_salary_visible,
        status,
      });

      return sendResponse(res, {
        message: "Job berhasil diperbarui",
      });
    } catch (err) {
      return next(err);
    }
  },

  deleteJob: async (req, res, next) => {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      await jobRepositories.verifyJobOwner(id, userId);
      await jobRepositories.deleteJob(id);

      return sendResponse(res, {
        message: "Job berhasil dihapus",
      });
    } catch (err) {
      return next(err);
    }
  },
};

export default jobController;
