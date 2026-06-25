import { v4 as uuidv4 } from 'uuid';
import applicationRepositories from '../repositories/application-repositories.js';
import { sendResponse } from '../../../utils/response.js';
import cacheService from '../../../cache/cache-service.js';
import { publishMessage } from '../../../mq/publisher.js';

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

      // invalidate list cache
      await cacheService.delete(`applications:user:${userId}`);
      await cacheService.delete(`applications:job:${job_id}`);

      await publishMessage({ application_id: application.id });

      return sendResponse(res, {
        code: 201,
        message: 'Lamaran berhasil dikirim',
        data: {
          id: application.id,
          user_id: application.user_id,
          job_id: application.job_id,
          status: application.status,
        },
      });
    } catch (err) {
      return next(err);
    }
  },

  getAllApplications: async (req, res, next) => {
    try {
      const applications = await applicationRepositories.getAllApplications();
      return sendResponse(res, {
        message: 'Applications berhasil didapatkan',
        data: { applications },
      });
    } catch (err) {
      return next(err);
    }
  },

  getApplicationById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const cacheKey = `application:${id}`;

      const cached = await cacheService.get(cacheKey);
      if (cached) {
        res.setHeader('X-Data-Source', 'cache');
        return sendResponse(res, {
          message: 'Application berhasil didapatkan',
          data: cached,
        });
      }

      const application = await applicationRepositories.getApplicationById(id);
      await cacheService.set(cacheKey, application);

      res.setHeader('X-Data-Source', 'database');

      return sendResponse(res, {
        message: 'Application berhasil didapatkan',
        data: application,
      });
    } catch (err) {
      return next(err);
    }
  },

  getApplicationsByUser: async (req, res, next) => {
    try {
      const { userId } = req.params;
      const cacheKey = `applications:user:${userId}`;

      const cached = await cacheService.get(cacheKey);
      if (cached) {
        res.setHeader('X-Data-Source', 'cache');
        return sendResponse(res, {
          message: 'Applications berhasil didapatkan',
          data: { applications: cached },
        });
      }

      const applications =
        await applicationRepositories.getApplicationsByUser(userId);
      await cacheService.set(cacheKey, applications);

      res.setHeader('X-Data-Source', 'database');

      return sendResponse(res, {
        message: 'Applications berhasil didapatkan',
        data: { applications },
      });
    } catch (err) {
      return next(err);
    }
  },

  getApplicationsByJob: async (req, res, next) => {
    try {
      const { jobId } = req.params;
      const cacheKey = `applications:job:${jobId}`;

      const cached = await cacheService.get(cacheKey);
      if (cached) {
        res.setHeader('X-Data-Source', 'cache');
        return sendResponse(res, {
          message: 'Applications berhasil didapatkan',
          data: { applications: cached },
        });
      }

      const applications =
        await applicationRepositories.getApplicationsByJob(jobId);
      await cacheService.set(cacheKey, applications);

      res.setHeader('X-Data-Source', 'database');

      return sendResponse(res, {
        message: 'Applications berhasil didapatkan',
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

      const application = await applicationRepositories.getApplicationById(id);
      await applicationRepositories.updateApplicationStatus(id, { status });

      // invalidate cache
      await cacheService.delete(`application:${id}`);
      await cacheService.delete(`applications:user:${application.user_id}`);
      await cacheService.delete(`applications:job:${application.job_id}`);

      return sendResponse(res, {
        message: 'Status lamaran berhasil diperbarui',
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

      // invalidate cache
      await cacheService.delete(`application:${id}`);

      return sendResponse(res, {
        message: 'Lamaran berhasil dihapus',
      });
    } catch (err) {
      return next(err);
    }
  },
};

export default applicationController;
