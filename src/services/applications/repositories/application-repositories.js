import pool from '../../../db/pool.js';
import { NotFoundError, InvariantError } from '../../../exceptions/index.js';

const applicationRepositories = {
  createApplication: async ({ id, userId, jobId, coverLetter }) => {
    // cek apakah user sudah apply job ini sebelumnya
    const existing = await pool.query(
      `SELECT id FROM applications WHERE user_id = $1 AND job_id = $2`,
      [userId, jobId],
    );

    if (existing.rows.length) {
      throw new InvariantError('Anda sudah melamar pekerjaan ini');
    }

    const result = await pool.query(
      `INSERT INTO applications (id, user_id, job_id, cover_letter)
       VALUES ($1, $2, $3, $4)
       RETURNING id, user_id, job_id, status`,
      [id, userId, jobId, coverLetter],
    );

    return result.rows[0];
  },

  getAllApplications: async () => {
    const result = await pool.query(
      `SELECT a.id, a.status, a.cover_letter, a.created_at, a.updated_at,
              u.id as user_id, u.name as user_name, u.email as user_email,
              j.id as job_id, j.title as job_title, j.status as job_status,
              c.id as company_id, c.name as company_name
       FROM applications a
       LEFT JOIN users u ON a.user_id = u.id
       LEFT JOIN jobs j ON a.job_id = j.id
       LEFT JOIN companies c ON j.company_id = c.id
       ORDER BY a.created_at DESC`,
    );
    return result.rows;
  },

  getApplicationById: async (id) => {
    const result = await pool.query(
      `SELECT a.id, a.status, a.cover_letter, a.created_at, a.updated_at,
              u.id as user_id, u.name as user_name, u.email as user_email,
              j.id as job_id, j.title as job_title,
              c.id as company_id, c.name as company_name
       FROM applications a
       LEFT JOIN users u ON a.user_id = u.id
       LEFT JOIN jobs j ON a.job_id = j.id
       LEFT JOIN companies c ON j.company_id = c.id
       WHERE a.id = $1`,
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Application tidak ditemukan');
    }

    return result.rows[0];
  },

  getApplicationsByUser: async (userId) => {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(userId)) return [];

    const result = await pool.query(
      `SELECT a.id, a.user_id, a.job_id, a.status, a.cover_letter,
            a.created_at, a.updated_at,
            j.title as job_title,
            j.description as job_description,
            j.job_type,
            j.experience_level,
            j.location_type,
            j.location_city,
            c.id as company_id,
            c.name as company_name
     FROM applications a
     LEFT JOIN jobs j ON a.job_id = j.id
     LEFT JOIN companies c ON j.company_id = c.id
     WHERE a.user_id = $1
     ORDER BY a.created_at DESC`,
      [userId],
    );
    return result.rows;
  },

  getApplicationsByJob: async (jobId) => {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(jobId)) return [];

    const result = await pool.query(
      `SELECT a.id, a.status, a.cover_letter, a.created_at,
            u.id as user_id, u.name as user_name, u.email as user_email,
            j.id as job_id, j.title as job_title
     FROM applications a
     LEFT JOIN users u ON a.user_id = u.id
     LEFT JOIN jobs j ON a.job_id = j.id
     WHERE a.job_id = $1
     ORDER BY a.created_at DESC`,
      [jobId],
    );
    return result.rows;
  },

  updateApplicationStatus: async (id, { status }) => {
    const result = await pool.query(
      `UPDATE applications
       SET status = $1,
           updated_at = NOW()
       WHERE id = $2
       RETURNING id`,
      [status, id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Application tidak ditemukan');
    }

    return result.rows[0];
  },

  deleteApplication: async (id) => {
    const result = await pool.query(
      `DELETE FROM applications WHERE id = $1 RETURNING id`,
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Application tidak ditemukan');
    }
  },

  verifyApplicationOwner: async (applicationId, userId) => {
    const result = await pool.query(
      `SELECT user_id FROM applications WHERE id = $1`,
      [applicationId],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Application tidak ditemukan');
    }

    if (result.rows[0].user_id !== userId) {
      throw new InvariantError('Anda tidak berhak mengakses resource ini');
    }
  },
};

export default applicationRepositories;
