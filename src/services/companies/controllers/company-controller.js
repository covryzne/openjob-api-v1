import { v4 as uuidv4 } from 'uuid';
import companyRepositories from '../repositories/company-repositories.js';
import { sendResponse } from '../../../utils/response.js';
import cacheService from '../../../cache/cache-service.js';

const companyController = {
  createCompany: async (req, res, next) => {
    try {
      const { name, location, description, website } = req.body;
      const userId = req.user.id;
      const id = uuidv4();

      const company = await companyRepositories.createCompany({
        id,
        userId,
        name,
        location,
        description,
        website,
      });

      return sendResponse(res, {
        code: 201,
        message: 'Company berhasil dibuat',
        data: { id: company.id },
      });
    } catch (err) {
      return next(err);
    }
  },

  getAllCompanies: async (req, res, next) => {
    try {
      const companies = await companyRepositories.getAllCompanies();
      return sendResponse(res, {
        message: 'Companies berhasil didapatkan',
        data: { companies },
      });
    } catch (err) {
      return next(err);
    }
  },

  getCompanyById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const cacheKey = `company:${id}`;

      // cek cache dulu
      const cached = await cacheService.get(cacheKey);
      if (cached) {
        res.setHeader('X-Data-Source', 'cache');
        return sendResponse(res, {
          message: 'Company berhasil didapatkan',
          data: cached,
        });
      }

      // cache miss — ambil dari DB
      const company = await companyRepositories.getCompanyById(id);
      await cacheService.set(cacheKey, company);

      res.setHeader('X-Data-Source', 'database');

      return sendResponse(res, {
        message: 'Company berhasil didapatkan',
        data: company,
      });
    } catch (err) {
      return next(err);
    }
  },

  updateCompany: async (req, res, next) => {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      await companyRepositories.verifyCompanyOwner(id, userId);

      const { name, location, description, website } = req.body;
      await companyRepositories.updateCompany(id, {
        name,
        location,
        description,
        website,
      });

      // invalidate cache
      await cacheService.delete(`company:${id}`);

      return sendResponse(res, {
        message: 'Company berhasil diperbarui',
      });
    } catch (err) {
      return next(err);
    }
  },

  deleteCompany: async (req, res, next) => {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      await companyRepositories.verifyCompanyOwner(id, userId);
      await companyRepositories.deleteCompany(id);

      // invalidate cache
      await cacheService.delete(`company:${id}`);

      return sendResponse(res, {
        message: 'Company berhasil dihapus',
      });
    } catch (err) {
      return next(err);
    }
  },
};

export default companyController;
