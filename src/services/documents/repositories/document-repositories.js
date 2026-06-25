import pool from '../../../db/pool.js';
import { NotFoundError } from '../../../exceptions/index.js';

const documentRepositories = {
  saveDocument: async ({
    id,
    userId,
    filename,
    storedFilename,
    filePath,
    mimeType,
    size,
  }) => {
    const result = await pool.query(
      `INSERT INTO documents (id, user_id, filename, stored_filename, file_path, mime_type, size)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id`,
      [id, userId, filename, storedFilename, filePath, mimeType, size],
    );
    return result.rows[0];
  },

  getAllDocuments: async (userId) => {
    const result = await pool.query(
      `SELECT id, filename, stored_filename, file_path, mime_type, size, created_at
       FROM documents
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId],
    );
    return result.rows;
  },

  getDocumentById: async (id) => {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(id)) {
      throw new NotFoundError('Document tidak ditemukan');
    }

    const result = await pool.query(
      `SELECT id, user_id, filename, stored_filename, file_path, mime_type, size, created_at
       FROM documents WHERE id = $1`,
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Document tidak ditemukan');
    }

    return result.rows[0];
  },

  deleteDocument: async (id) => {
    const result = await pool.query(
      `DELETE FROM documents WHERE id = $1 RETURNING id, file_path`,
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Document tidak ditemukan');
    }

    return result.rows[0];
  },
};

export default documentRepositories;
