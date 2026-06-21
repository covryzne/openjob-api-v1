import pool from "../../../db/pool.js";
import { NotFoundError, InvariantError } from "../../../exceptions/index.js";

const jobRepositories = {
  createJob: async ({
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
    is_salary_visible,
    status,
  }) => {
    const result = await pool.query(
      `INSERT INTO jobs (id, company_id, category_id, title, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
       RETURNING id`,
      [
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
        is_salary_visible,
        status,
      ],
    );
    return result.rows[0];
  },

  getAllJobs: async ({ title, companyName } = {}) => {
    let query = `
      SELECT j.id, j.title, j.job_type, j.experience_level,
             j.location_type, j.location_city, j.salary_min,
             j.salary_max, j.is_salary_visible, j.status,
             j.created_at, c.id as company_id, c.name as company_name,
             cat.id as category_id, cat.name as category_name
      FROM jobs j
      LEFT JOIN companies c ON j.company_id = c.id
      LEFT JOIN categories cat ON j.category_id = cat.id
      WHERE 1=1
    `;

    const params = [];

    if (title) {
      params.push(`%${title}%`);
      query += ` AND j.title ILIKE $${params.length}`;
    }

    if (companyName) {
      params.push(`%${companyName}%`);
      query += ` AND c.name ILIKE $${params.length}`;
    }

    query += ` ORDER BY j.created_at DESC`;

    const result = await pool.query(query, params);
    return result.rows;
  },

  getJobById: async (id) => {
    const result = await pool.query(
      `SELECT j.id, j.title, j.description, j.job_type, j.experience_level,
              j.location_type, j.location_city, j.salary_min, j.salary_max,
              j.is_salary_visible, j.status, j.created_at, j.updated_at,
              c.id as company_id, c.name as company_name, c.location as company_location,
              cat.id as category_id, cat.name as category_name
       FROM jobs j
       LEFT JOIN companies c ON j.company_id = c.id
       LEFT JOIN categories cat ON j.category_id = cat.id
       WHERE j.id = $1`,
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError("Job tidak ditemukan");
    }

    return result.rows[0];
  },

  getJobsByCompany: async (companyId) => {
    // kalau bukan UUID valid, langsung return kosong
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(companyId)) return [];

    const result = await pool.query(
      `SELECT j.id, j.title, j.job_type, j.experience_level,
            j.location_type, j.location_city, j.salary_min,
            j.salary_max, j.is_salary_visible, j.status, j.created_at,
            c.id as company_id, c.name as company_name,
            cat.id as category_id, cat.name as category_name
     FROM jobs j
     LEFT JOIN companies c ON j.company_id = c.id
     LEFT JOIN categories cat ON j.category_id = cat.id
     WHERE j.company_id = $1
     ORDER BY j.created_at DESC`,
      [companyId],
    );
    return result.rows;
  },

  getJobsByCategory: async (categoryId) => {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(categoryId)) return [];

    const result = await pool.query(
      `SELECT j.id, j.title, j.job_type, j.experience_level,
            j.location_type, j.location_city, j.salary_min,
            j.salary_max, j.is_salary_visible, j.status, j.created_at,
            c.id as company_id, c.name as company_name,
            cat.id as category_id, cat.name as category_name
     FROM jobs j
     LEFT JOIN companies c ON j.company_id = c.id
     LEFT JOIN categories cat ON j.category_id = cat.id
     WHERE j.category_id = $1
     ORDER BY j.created_at DESC`,
      [categoryId],
    );
    return result.rows;
  },

  updateJob: async (
    id,
    {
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
    },
  ) => {
    const result = await pool.query(
      `UPDATE jobs
       SET company_id = COALESCE($1, company_id),
           category_id = COALESCE($2, category_id),
           title = COALESCE($3, title),
           description = COALESCE($4, description),
           job_type = COALESCE($5, job_type),
           experience_level = COALESCE($6, experience_level),
           location_type = COALESCE($7, location_type),
           location_city = COALESCE($8, location_city),
           salary_min = COALESCE($9, salary_min),
           salary_max = COALESCE($10, salary_max),
           is_salary_visible = COALESCE($11, is_salary_visible),
           status = COALESCE($12, status),
           updated_at = NOW()
       WHERE id = $13
       RETURNING id`,
      [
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
        id,
      ],
    );

    if (!result.rows.length) {
      throw new NotFoundError("Job tidak ditemukan");
    }

    return result.rows[0];
  },

  deleteJob: async (id) => {
    const result = await pool.query(
      `DELETE FROM jobs WHERE id = $1 RETURNING id`,
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError("Job tidak ditemukan");
    }
  },

  verifyJobOwner: async (jobId, userId) => {
    const result = await pool.query(
      `SELECT c.user_id
       FROM jobs j
       LEFT JOIN companies c ON j.company_id = c.id
       WHERE j.id = $1`,
      [jobId],
    );

    if (!result.rows.length) {
      throw new NotFoundError("Job tidak ditemukan");
    }

    if (result.rows[0].user_id !== userId) {
      throw new InvariantError("Anda tidak berhak mengakses resource ini");
    }
  },
};

export default jobRepositories;
