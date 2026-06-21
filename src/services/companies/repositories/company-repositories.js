import pool from "../../../db/pool.js";
import { NotFoundError, InvariantError } from "../../../exceptions/index.js";

const companyRepositories = {
  createCompany: async ({
    id,
    userId,
    name,
    location,
    description,
    website,
  }) => {
    const result = await pool.query(
      `INSERT INTO companies (id, user_id, name, location, description, website)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id`,
      [id, userId, name, location, description, website],
    );
    return result.rows[0];
  },

  getAllCompanies: async () => {
    const result = await pool.query(
      `SELECT id, name, location, description, website, created_at
       FROM companies
       ORDER BY created_at DESC`,
    );
    return result.rows;
  },

  getCompanyById: async (id) => {
    const result = await pool.query(
      `SELECT id, user_id, name, location, description, website, created_at, updated_at
       FROM companies WHERE id = $1`,
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError("Company tidak ditemukan");
    }

    return result.rows[0];
  },

  updateCompany: async (id, { name, location, description, website }) => {
    const result = await pool.query(
      `UPDATE companies
       SET name = COALESCE($1, name),
           location = COALESCE($2, location),
           description = COALESCE($3, description),
           website = COALESCE($4, website),
           updated_at = NOW()
       WHERE id = $5
       RETURNING id`,
      [name, location, description, website, id],
    );

    if (!result.rows.length) {
      throw new NotFoundError("Company tidak ditemukan");
    }

    return result.rows[0];
  },

  deleteCompany: async (id) => {
    const result = await pool.query(
      `DELETE FROM companies WHERE id = $1 RETURNING id`,
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError("Company tidak ditemukan");
    }
  },

  verifyCompanyOwner: async (companyId, userId) => {
    const result = await pool.query(
      `SELECT user_id FROM companies WHERE id = $1`,
      [companyId],
    );

    if (!result.rows.length) {
      throw new NotFoundError("Company tidak ditemukan");
    }

    if (result.rows[0].user_id !== userId) {
      throw new InvariantError("Anda tidak berhak mengakses resource ini");
    }
  },
};

export default companyRepositories;
