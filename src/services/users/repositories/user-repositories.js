import pool from "../../../db/pool.js";
import { NotFoundError } from "../../../exceptions/index.js";

const userRepositories = {
  createUser: async ({ id, name, email, password, role }) => {
    const result = await pool.query(
      `INSERT INTO users (id, name, email, password, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [id, name, email, password, role],
    );
    return result.rows[0];
  },

  getUserById: async (id) => {
    const result = await pool.query(
      `SELECT id, name, email, role, created_at, updated_at
       FROM users WHERE id = $1`,
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError("User tidak ditemukan");
    }

    return result.rows[0];
  },

  getUserByEmail: async (email) => {
    const result = await pool.query(
      `SELECT id, name, email, password, role
       FROM users WHERE email = $1`,
      [email],
    );

    return result.rows[0] || null;
  },
};

export default userRepositories;
