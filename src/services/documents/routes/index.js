import { Router } from 'express';
import documentController from '../controllers/document-controller.js';
import authMiddleware from '../../../middlewares/auth.js';
import upload from '../middlewares/upload.js';

const router = Router();

// PROTECTED
router.post(
  '/',
  authMiddleware,
  upload.single('file'),
  documentController.uploadDocument,
);
router.get('/', authMiddleware, documentController.getAllDocuments);
router.get('/:id', documentController.getDocumentById);
router.delete('/:id', authMiddleware, documentController.deleteDocument);

export default router;
