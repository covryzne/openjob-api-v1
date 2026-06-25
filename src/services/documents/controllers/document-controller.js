import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import fs from 'fs';
import documentRepositories from '../repositories/document-repositories.js';
import { sendResponse } from '../../../utils/response.js';
import { InvariantError } from '../../../exceptions/index.js';

const documentController = {
  uploadDocument: async (req, res, next) => {
    try {
      if (!req.file) {
        throw new InvariantError('File is required');
      }

      const userId = req.user.id;
      const id = uuidv4();
      const {
        originalname,
        filename,
        path: filePath,
        mimetype,
        size,
      } = req.file;

      await documentRepositories.saveDocument({
        id,
        userId,
        filename: originalname,
        storedFilename: filename,
        filePath,
        mimeType: mimetype,
        size,
      });

      return sendResponse(res, {
        code: 201,
        message: 'Dokumen berhasil diunggah',
        data: {
          documentId: id, // dari data.id → data.documentId
          filename, // stored filename
          originalName: originalname, // nama asli file
          size,
        },
      });
    } catch (err) {
      if (req.file) {
        fs.unlink(req.file.path, () => {});
      }
      return next(err);
    }
  },

  getAllDocuments: async (req, res, next) => {
    try {
      const userId = req.user.id;
      const documents = await documentRepositories.getAllDocuments(userId);

      return sendResponse(res, {
        message: 'Dokumen berhasil didapatkan',
        data: { documents },
      });
    } catch (err) {
      return next(err);
    }
  },

  getDocumentById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const document = await documentRepositories.getDocumentById(id);

      // serve file langsung ke browser
      const absolutePath = path.resolve(document.file_path);

      if (!fs.existsSync(absolutePath)) {
        throw new NotFoundError('File tidak ditemukan di server');
      }

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader(
        'Content-Disposition',
        `inline; filename="${document.filename}"`,
      );
      return fs.createReadStream(absolutePath).pipe(res);
    } catch (err) {
      return next(err);
    }
  },

  deleteDocument: async (req, res, next) => {
    try {
      const { id } = req.params;
      const document = await documentRepositories.deleteDocument(id);

      // hapus file dari disk
      const absolutePath = path.resolve(document.file_path);
      if (fs.existsSync(absolutePath)) {
        fs.unlinkSync(absolutePath);
      }

      return sendResponse(res, {
        message: 'Dokumen berhasil dihapus',
      });
    } catch (err) {
      return next(err);
    }
  },
};

export default documentController;
