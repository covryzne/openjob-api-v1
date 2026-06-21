/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.createTable("bookmarks", {
    id: {
      type: "UUID",
      primaryKey: true,
      default: pgm.func("uuid_generate_v4()"),
    },
    user_id: {
      type: "UUID",
      notNull: true,
      references: '"users"',
      onDelete: "CASCADE",
    },
    job_id: {
      type: "UUID",
      notNull: true,
      references: '"jobs"',
      onDelete: "CASCADE",
    },
    created_at: {
      type: "TIMESTAMP",
      default: pgm.func("NOW()"),
    },
  });

  // unique constraint: 1 user tidak bisa bookmark job yang sama 2x
  pgm.addConstraint(
    "bookmarks",
    "unique_user_job_bookmark",
    "UNIQUE(user_id, job_id)",
  );
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable("bookmarks");
};
