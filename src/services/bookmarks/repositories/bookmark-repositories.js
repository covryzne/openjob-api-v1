import pool from '../../../db/pool.js';
import { NotFoundError, InvariantError } from '../../../exceptions/index.js';

const bookmarkRepositories = {
  createBookmark: async ({ id, userId, jobId }) => {
    // cek apakah sudah pernah bookmark job ini
    const existing = await pool.query(
      `SELECT id FROM bookmarks WHERE user_id = $1 AND job_id = $2`,
      [userId, jobId],
    );

    if (existing.rows.length) {
      throw new InvariantError('Job sudah ada di bookmark Anda');
    }

    const result = await pool.query(
      `INSERT INTO bookmarks (id, user_id, job_id)
       VALUES ($1, $2, $3)
       RETURNING id`,
      [id, userId, jobId],
    );

    return result.rows[0];
  },

  getBookmarkById: async (id) => {
    const result = await pool.query(
      `SELECT b.id, b.created_at,
              u.id as user_id, u.name as user_name,
              j.id as job_id, j.title as job_title,
              c.id as company_id, c.name as company_name
       FROM bookmarks b
       LEFT JOIN users u ON b.user_id = u.id
       LEFT JOIN jobs j ON b.job_id = j.id
       LEFT JOIN companies c ON j.company_id = c.id
       WHERE b.id = $1`,
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Bookmark tidak ditemukan');
    }

    return result.rows[0];
  },

  deleteBookmarkByUserAndJob: async ({ userId, jobId }) => {
    const result = await pool.query(
      `DELETE FROM bookmarks
       WHERE user_id = $1 AND job_id = $2
       RETURNING id`,
      [userId, jobId],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Bookmark tidak ditemukan');
    }
  },

  getAllBookmarksByUser: async (userId) => {
    const result = await pool.query(
      `SELECT b.id, b.user_id, b.job_id, b.created_at,
            j.title as job_title,
            j.description as job_description,
            j.job_type,
            j.experience_level,
            j.location_type,
            j.location_city,
            j.salary_min,
            j.salary_max,
            j.is_salary_visible,
            j.status as job_status,
            j.created_at as job_created_at,
            c.id as company_id,
            c.name as company_name,
            c.location as company_location
       FROM bookmarks b
       LEFT JOIN jobs j ON b.job_id = j.id
       LEFT JOIN companies c ON j.company_id = c.id
       WHERE b.user_id = $1
       ORDER BY b.created_at DESC`,
      [userId],
    );

    return result.rows;
  },
};

export default bookmarkRepositories;
