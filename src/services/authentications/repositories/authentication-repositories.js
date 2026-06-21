import pool from "../../../db/pool.js";
import { InvariantError } from "../../../exceptions/index.js";

const authenticationRepositories = {
  saveRefreshToken: async (refreshToken) => {
    await pool.query(
      `INSERT INTO authentications (refresh_token) VALUES ($1)`,
      [refreshToken],
    );
  },

  verifyRefreshToken: async (refreshToken) => {
    const result = await pool.query(
      `SELECT refresh_token FROM authentications WHERE refresh_token = $1`,
      [refreshToken],
    );

    if (!result.rows.length) {
      throw new InvariantError("Refresh token tidak valid");
    }
  },

  deleteRefreshToken: async (refreshToken) => {
    await pool.query(`DELETE FROM authentications WHERE refresh_token = $1`, [
      refreshToken,
    ]);
  },
};

export default authenticationRepositories;
