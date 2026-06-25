import pool from '../../../db/pool.js';
import { NotFoundError } from '../../../exceptions/index.js';

const categoryRepositories = {
  createCategory: async ({ id, name }) => {
    const result = await pool.query(
      `INSERT INTO categories (id, name)
       VALUES ($1, $2)
       RETURNING id`,
      [id, name],
    );
    return result.rows[0];
  },

  getAllCategories: async () => {
    const result = await pool.query(
      `SELECT id, name, created_at, updated_at
     FROM categories
     ORDER BY created_at DESC`,
    );
    return result.rows;
  },

  getCategoryById: async (id) => {
    const result = await pool.query(
      `SELECT id, name, created_at, updated_at
       FROM categories WHERE id = $1`,
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Category tidak ditemukan');
    }

    return result.rows[0];
  },

  updateCategory: async (id, { name }) => {
    const result = await pool.query(
      `UPDATE categories
       SET name = $1,
           updated_at = NOW()
       WHERE id = $2
       RETURNING id`,
      [name, id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Category tidak ditemukan');
    }

    return result.rows[0];
  },

  deleteCategory: async (id) => {
    const result = await pool.query(
      `DELETE FROM categories WHERE id = $1 RETURNING id`,
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Category tidak ditemukan');
    }
  },
};

export default categoryRepositories;
